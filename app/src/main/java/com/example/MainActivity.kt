package com.example

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.graphics.Color as AndroidColor
import android.os.Build
import android.os.Bundle
import android.view.HapticFeedbackConstants
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.viewinterop.AndroidView
import com.example.ai.AssistantSettings
import com.example.ai.ChatTurn
import com.example.ai.LeatherAiRepository
import com.example.ai.PlaceholderLeatherAiRepository
import com.example.ui.theme.MyApplicationTheme
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject

private const val LOCAL_PREVIEW_URL = "file:///android_asset/index.html"
private const val PREFS_NAME = "leather_assistant_prefs"
private const val PREF_KEY_SETTINGS = "assistant_settings_json"

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(AndroidColor.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(AndroidColor.TRANSPARENT)
        )
        setContent {
            MyApplicationTheme {
                LeatherDiceHtmlPreviewScreen()
            }
        }
    }
}

private class DicePreviewBridge(
    private val context: Context,
    private val hostWebView: WebView,
    private val aiRepository: LeatherAiRepository
) {
    private val bridgeScope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    private val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    @Volatile
    private var disposed = false

    fun dispose() {
        disposed = true
        bridgeScope.cancel()
    }

    @JavascriptInterface
    fun saveAssistantSettings(json: String) {
        prefs.edit().putString(PREF_KEY_SETTINGS, json).apply()
    }

    @JavascriptInterface
    fun loadAssistantSettings(): String {
        return prefs.getString(PREF_KEY_SETTINGS, "") ?: ""
    }

    @JavascriptInterface
    fun onDiceBounce(intensity: Double) {
        if (disposed) return
        hostWebView.post {
            if (disposed) return@post
            val feedback = if (intensity > 0.55) {
                HapticFeedbackConstants.KEYBOARD_TAP
            } else {
                HapticFeedbackConstants.CLOCK_TICK
            }
            hostWebView.performHapticFeedback(feedback)
        }
    }

    @JavascriptInterface
    fun onDiceLand(value: Int) {
        if (disposed) return
        hostWebView.post {
            if (disposed) return@post
            val feedback = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                HapticFeedbackConstants.CONFIRM
            } else {
                HapticFeedbackConstants.LONG_PRESS
            }
            hostWebView.performHapticFeedback(feedback)
        }
    }

    @JavascriptInterface
    fun onPuzzleSnap() {
        if (disposed) return
        hostWebView.post {
            if (disposed) return@post
            hostWebView.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
        }
    }

    @JavascriptInterface
    fun onPuzzleSolved() {
        if (disposed) return
        hostWebView.post {
            if (disposed) return@post
            val feedback = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                HapticFeedbackConstants.CONFIRM
            } else {
                HapticFeedbackConstants.LONG_PRESS
            }
            hostWebView.performHapticFeedback(feedback)
        }
    }

    @JavascriptInterface
    fun copyToClipboard(code: String) {
        val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
        clipboard?.setPrimaryClip(ClipData.newPlainText("DiscountCode", code))
        if (disposed) return
        hostWebView.post {
            if (disposed) return@post
            hostWebView.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP)
        }
    }

    @JavascriptInterface
    fun askOnlineAi(requestId: String, payloadJson: String) {
        bridgeScope.launch {
            val responseJson = try {
                val root = JSONObject(payloadJson)
                val prompt = root.optString("prompt", "")
                val settingsObj = root.optJSONObject("settings")
                val settings = AssistantSettings(
                    mode = settingsObj?.optString("mode", "hybrid") ?: "hybrid",
                    tone = settingsObj?.optString("tone", "friendly") ?: "friendly",
                    length = settingsObj?.optString("length", "balanced") ?: "balanced",
                    specialty = settingsObj?.optString("specialty", "all") ?: "all",
                    bulletFormat = settingsObj?.optBoolean("bulletFormat", true) ?: true,
                    includeCareTip = settingsObj?.optBoolean("includeCareTip", true) ?: true,
                    showFollowUps = settingsObj?.optBoolean("showFollowUps", true) ?: true,
                    userName = settingsObj?.optString("userName", "") ?: "",
                    customInstruction = settingsObj?.optString("customInstruction", "") ?: ""
                )

                val historyList = mutableListOf<ChatTurn>()
                val historyArr = root.optJSONArray("history")
                if (historyArr != null) {
                    for (i in 0 until historyArr.length()) {
                        val item = historyArr.optJSONObject(i) ?: continue
                        historyList.add(
                            ChatTurn(
                                role = item.optString("role", "user"),
                                text = item.optString("text", "")
                            )
                        )
                    }
                }

                val reply = aiRepository.generateReply(prompt, settings, historyList)
                JSONObject().apply {
                    put("text", reply.text)
                    put("isPlaceholder", reply.isPlaceholder)
                    if (reply.notice != null) {
                        put("notice", reply.notice)
                    }
                    put("followUps", JSONArray(reply.followUps))
                }
            } catch (_: Exception) {
                JSONObject().apply {
                    put(
                        "text",
                        "[پاسخ نمونه حالت آنلاین] در پردازش درخواست خطایی رخ داد. می‌توانید از حالت آفلاین تخصصی استفاده کنید."
                    )
                    put("isPlaceholder", true)
                    put(
                        "notice",
                        "پاسخ‌های هوش مصنوعی آنلاین (Gemini) نیازمند فعال‌سازی Firebase هستند و فعلاً به‌صورت نمونه نمایش داده می‌شوند."
                    )
                    put("followUps", JSONArray())
                }
            }

            if (disposed) return@launch
            val safeReqId = JSONObject.quote(requestId)
            val safeBody = JSONObject.quote(responseJson.toString())
            hostWebView.post {
                if (disposed) return@post
                hostWebView.evaluateJavascript(
                    "window.onOnlineAiResponse && window.onOnlineAiResponse($safeReqId, $safeBody);",
                    null
                )
            }
        }
    }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
fun LeatherDiceHtmlPreviewScreen(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    val density = LocalDensity.current
    val systemBarInsets = WindowInsets.systemBars
    val imeBottomPx = WindowInsets.ime.getBottom(density)
    val topInsetDp = with(density) { systemBarInsets.getTop(density).toDp().value }
    val bottomInsetDp = if (imeBottomPx > 0) {
        0f
    } else {
        with(density) { systemBarInsets.getBottom(density).toDp().value }
    }
    val webViewDescription = stringResource(R.string.webview_description)

    val aiRepository: LeatherAiRepository = remember { PlaceholderLeatherAiRepository() }
    var webViewRef by remember { mutableStateOf<WebView?>(null) }
    var bridgeRef by remember { mutableStateOf<DicePreviewBridge?>(null) }
    var pageLoaded by remember { mutableStateOf(false) }

    BackHandler {
        val webView = webViewRef
        if (webView != null && pageLoaded) {
            webView.evaluateJavascript("window.handleAndroidBack ? window.handleAndroidBack() : false;") { result ->
                if (result != "true") {
                    (context as? Activity)?.finish()
                }
            }
        } else {
            (context as? Activity)?.finish()
        }
    }

    LaunchedEffect(pageLoaded, topInsetDp, bottomInsetDp, webViewRef) {
        if (pageLoaded) {
            webViewRef?.evaluateJavascript(
                "window.applySafeInsets && window.applySafeInsets($topInsetDp, $bottomInsetDp);",
                null
            )
        }
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .imePadding()
            .semantics { contentDescription = webViewDescription }
            .testTag("leather_dice_html_preview")
    ) {
        AndroidView(
            modifier = Modifier
                .fillMaxSize()
                .testTag("leather_dice_webview"),
            factory = { ctx ->
                WebView(ctx).apply {
                    setBackgroundColor(AndroidColor.parseColor("#1A0E09"))
                    overScrollMode = View.OVER_SCROLL_NEVER
                    isVerticalScrollBarEnabled = false
                    isHorizontalScrollBarEnabled = false
                    isFocusable = true
                    isFocusableInTouchMode = true

                    settings.apply {
                        javaScriptEnabled = true
                        domStorageEnabled = true
                        allowFileAccess = true
                        allowContentAccess = false
                        mediaPlaybackRequiresUserGesture = false
                        cacheMode = WebSettings.LOAD_NO_CACHE
                        builtInZoomControls = false
                        displayZoomControls = false
                        setSupportZoom(false)
                    }

                    val bridge = DicePreviewBridge(ctx, this, aiRepository)
                    bridgeRef = bridge
                    addJavascriptInterface(bridge, "AndroidBridge")

                    webChromeClient = WebChromeClient()
                    webViewClient = object : WebViewClient() {
                        override fun shouldOverrideUrlLoading(
                            view: WebView?,
                            request: WebResourceRequest?
                        ): Boolean {
                            // Keep app strictly sandboxed to local bundled HTML
                            return request?.url?.toString() != LOCAL_PREVIEW_URL
                        }

                        override fun onPageFinished(view: WebView?, url: String?) {
                            super.onPageFinished(view, url)
                            pageLoaded = true
                            view?.evaluateJavascript(
                                "window.applySafeInsets && window.applySafeInsets($topInsetDp, $bottomInsetDp);",
                                null
                            )
                        }
                    }

                    loadUrl(LOCAL_PREVIEW_URL)
                    webViewRef = this
                }
            },
            onRelease = { webView ->
                bridgeRef?.dispose()
                bridgeRef = null
                webView.removeJavascriptInterface("AndroidBridge")
                webView.destroy()
            }
        )
    }
}

package com.example

import android.annotation.SuppressLint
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
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.viewinterop.AndroidView
import com.example.ui.theme.MyApplicationTheme

private const val LOCAL_PREVIEW_URL = "file:///android_asset/index.html"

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
    private val hostView: View
) {
    @JavascriptInterface
    fun onDiceBounce(intensity: Double) {
        hostView.post {
            val feedback = if (intensity > 0.55) {
                HapticFeedbackConstants.KEYBOARD_TAP
            } else {
                HapticFeedbackConstants.CLOCK_TICK
            }
            hostView.performHapticFeedback(feedback)
        }
    }

    @JavascriptInterface
    fun onDiceLand(value: Int) {
        hostView.post {
            val feedback = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                HapticFeedbackConstants.CONFIRM
            } else {
                HapticFeedbackConstants.LONG_PRESS
            }
            hostView.performHapticFeedback(feedback)
        }
    }

    @JavascriptInterface
    fun onPuzzleSnap() {
        hostView.post {
            hostView.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
        }
    }

    @JavascriptInterface
    fun onPuzzleSolved() {
        hostView.post {
            val feedback = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                HapticFeedbackConstants.CONFIRM
            } else {
                HapticFeedbackConstants.LONG_PRESS
            }
            hostView.performHapticFeedback(feedback)
        }
    }

    @JavascriptInterface
    fun copyToClipboard(code: String) {
        val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
        clipboard?.setPrimaryClip(ClipData.newPlainText("DiscountCode", code))
        hostView.post {
            hostView.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP)
        }
    }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
fun LeatherDiceHtmlPreviewScreen(modifier: Modifier = Modifier) {
    val density = LocalDensity.current
    val safeDrawingInsets = WindowInsets.safeDrawing
    val topInsetDp = with(density) { safeDrawingInsets.getTop(density).toDp().value }
    val bottomInsetDp = with(density) { safeDrawingInsets.getBottom(density).toDp().value }
    val webViewDescription = stringResource(R.string.webview_description)

    var webViewRef by remember { mutableStateOf<WebView?>(null) }
    var pageLoaded by remember { mutableStateOf(false) }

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
            .semantics { contentDescription = webViewDescription }
            .testTag("leather_dice_html_preview")
    ) {
        AndroidView(
            modifier = Modifier
                .fillMaxSize()
                .testTag("leather_dice_webview"),
            factory = { context ->
                WebView(context).apply {
                    setBackgroundColor(AndroidColor.parseColor("#1A0E09"))
                    overScrollMode = View.OVER_SCROLL_NEVER
                    isVerticalScrollBarEnabled = false
                    isHorizontalScrollBarEnabled = false

                    settings.apply {
                        javaScriptEnabled = true
                        domStorageEnabled = false
                        allowFileAccess = true
                        allowContentAccess = false
                        mediaPlaybackRequiresUserGesture = false
                        cacheMode = WebSettings.LOAD_NO_CACHE
                        builtInZoomControls = false
                        displayZoomControls = false
                        setSupportZoom(false)
                    }

                    addJavascriptInterface(DicePreviewBridge(context, this), "AndroidBridge")

                    webChromeClient = WebChromeClient()
                    webViewClient = object : WebViewClient() {
                        override fun shouldOverrideUrlLoading(
                            view: WebView?,
                            request: WebResourceRequest?
                        ): Boolean {
                            // Keep preview strictly sandboxed to local bundled HTML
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
                webView.removeJavascriptInterface("AndroidBridge")
                webView.destroy()
            }
        )
    }
}

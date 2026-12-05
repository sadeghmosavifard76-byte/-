package com.example

import android.content.Context
import androidx.test.core.app.ApplicationProvider
import com.example.ai.AssistantSettings
import com.example.ai.PlaceholderLeatherAiRepository
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class ExampleRobolectricTest {

    @Test
    fun `read app name string from context`() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        val appName = context.getString(R.string.app_name)
        assertEquals("تاس تخفیف", appName)
    }

    @Test
    fun `placeholder online ai respects custom user settings and returns notice`() = runTest {
        val repo = PlaceholderLeatherAiRepository()
        val settings = AssistantSettings(
            mode = "online",
            tone = "artisan",
            length = "detailed",
            specialty = "bags",
            bulletFormat = true,
            includeCareTip = true,
            showFollowUps = true,
            userName = "رضا",
            customInstruction = "روی چرم گاوی تمرکز کن"
        )
        val reply = repo.generateReply("کیف اداری خوب معرفی کن", settings, emptyList())
        assertTrue(reply.isPlaceholder)
        assertTrue(reply.text.contains("رضا"))
        assertTrue(reply.text.contains("روی چرم گاوی تمرکز کن"))
        assertNotNull(reply.notice)
        assertTrue(reply.followUps.isNotEmpty())
    }
}

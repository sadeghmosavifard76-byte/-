package com.example.ai

import kotlinx.coroutines.delay

/**
 * User-customizable response settings for the Natural Leather Assistant.
 */
data class AssistantSettings(
    val mode: String = "hybrid", // "hybrid", "offline", "online"
    val tone: String = "friendly", // "friendly", "formal", "artisan", "stylist"
    val length: String = "balanced", // "short", "balanced", "detailed"
    val specialty: String = "all", // "all", "bags", "shoes", "apparel"
    val bulletFormat: Boolean = true,
    val includeCareTip: Boolean = true,
    val showFollowUps: Boolean = true,
    val userName: String = "",
    val customInstruction: String = ""
)

data class ChatTurn(
    val role: String,
    val text: String
)

data class AiAssistantReply(
    val text: String,
    val isPlaceholder: Boolean,
    val notice: String? = null,
    val followUps: List<String> = emptyList()
)

/**
 * Single AI boundary for online Gemini responses.
 * When Firebase AI Logic is enabled, swap [PlaceholderLeatherAiRepository] for a
 * Firebase.ai-backed implementation without changing UI or bridge code.
 */
interface LeatherAiRepository {
    suspend fun generateReply(
        prompt: String,
        settings: AssistantSettings,
        history: List<ChatTurn>
    ): AiAssistantReply
}

/**
 * Placeholder online AI repository used when Firebase setup is declined.
 * Returns clearly labeled sample responses reflecting the user's chosen response settings.
 */
class PlaceholderLeatherAiRepository : LeatherAiRepository {

    override suspend fun generateReply(
        prompt: String,
        settings: AssistantSettings,
        history: List<ChatTurn>
    ): AiAssistantReply {
        delay(420)

        val greeting = buildGreeting(settings)
        val specialtyNote = when (settings.specialty) {
            "bags" -> "کیف، کیف پول و اکسسوری چرم طبیعی"
            "shoes" -> "کفش، کالج و نیم‌بوت چرم طبیعی"
            "apparel" -> "کت، کاپشن و پوشاک چرم طبیعی"
            else -> "کیف، کفش و پوشاک چرم طبیعی"
        }

        val customLine = if (settings.customInstruction.isNotBlank()) {
            "\n• ترجیح ثبت‌شده شما («${settings.customInstruction.trim()}») در ساختار پاسخ لحاظ شده است."
        } else {
            ""
        }

        val body = when (settings.length) {
            "short" -> buildString {
                append("[پاسخ نمونه حالت آنلاین] $greeting\n")
                append("درباره پرسش «${prompt.trim().take(70)}» در حوزه $specialtyNote، پس از فعال‌سازی سرویس Firebase AI پاسخ هوشمند و دقیق Gemini اینجا تولید می‌شود.")
                append(customLine)
            }

            "detailed" -> buildString {
                append("[پاسخ نمونه حالت آنلاین] $greeting\n\n")
                append("پرسش شما («${prompt.trim().take(90)}») در حوزه $specialtyNote دریافت شد.\n")
                if (settings.bulletFormat) {
                    append("• وضعیت اتصال هوش مصنوعی آنلاین: غیرفعال (نیازمند فعال‌سازی Firebase AI Logic)\n")
                    append("• لحن انتخابی شما: ${toneLabel(settings.tone)}\n")
                    append("• سطح جزئیات انتخابی: کامل و جامع\n")
                    append("• پیشنهاد فوری: برای دریافت پاسخ واقعی و تخصصی همین الان بدون نیاز به اینترنت، حالت دستیار را روی «آفلاین» یا «ترکیبی» قرار دهید.")
                } else {
                    append("در حال حاضر چون سرویس Firebase فعال نشده، بخش هوش مصنوعی آنلاین فقط پاسخ نمونه نمایش می‌دهد. با این حال تنظیمات شما با لحن «${toneLabel(settings.tone)}» ذخیره شده و می‌توانید همین لحظه از دستیار تخصصی آفلاین چرم طبیعی استفاده کنید.")
                }
                append(customLine)
                if (settings.includeCareTip) {
                    append("\n\nنکته نگهداری چرم: محصولات چرم طبیعی را دور از حرارت مستقیم و در کاور پارچه‌ای تنفس‌پذیر نگهداری کنید.")
                }
            }

            else -> buildString {
                append("[پاسخ نمونه حالت آنلاین] $greeting\n")
                append("پرسش شما درباره «${prompt.trim().take(80)}» در زمینه $specialtyNote ثبت شد. برای پاسخ واقعی هوش مصنوعی آنلاین (Gemini)، فعال‌سازی Firebase لازم است؛ اما می‌توانید هم‌اکنون از حالت آفلاین برای راهنمایی واقعی و تخصصی چرم طبیعی استفاده کنید.")
                append(customLine)
            }
        }

        val followUps = if (settings.showFollowUps) {
            listOf(
                "چطور چرم طبیعی را از مصنوعی تشخیص بدهم؟",
                "بهترین واکس برای کفش و کیف چرم طبیعی چیست؟",
                "راهنمای انتخاب کت چرم طبیعی"
            )
        } else {
            emptyList()
        }

        return AiAssistantReply(
            text = body,
            isPlaceholder = true,
            notice = "پاسخ‌های هوش مصنوعی آنلاین (Gemini) نیازمند فعال‌سازی Firebase هستند و فعلاً به‌صورت نمونه نمایش داده می‌شوند.",
            followUps = followUps
        )
    }

    private fun buildGreeting(settings: AssistantSettings): String {
        val namePart = settings.userName.trim()
        return when (settings.tone) {
            "formal" -> if (namePart.isNotEmpty()) "جناب/سرکار $namePart گرامی،" else "مشتری گرامی،"
            "artisan" -> if (namePart.isNotEmpty()) "$namePart عزیز، از دیدگاه سراجی و چرم‌دوزی:" else "از دیدگاه کارگاهی و تخصصی چرم:"
            "stylist" -> if (namePart.isNotEmpty()) "$namePart جان، برای استایل شیک چرمی:" else "سلام خوش‌استایل!"
            else -> if (namePart.isNotEmpty()) "سلام $namePart جان!" else "سلام دوست عزیز!"
        }
    }

    private fun toneLabel(tone: String): String = when (tone) {
        "formal" -> "رسمی و حرفه‌ای"
        "artisan" -> "استادکار تخصصی چرم"
        "stylist" -> "مشاور فروش و استایل"
        else -> "صمیمی و محاوره‌ای"
    }
}

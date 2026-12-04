package com.example.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable

private val LeatherColorScheme = darkColorScheme(
    primary = BrassGoldMid,
    onPrimary = LeatherEspresso,
    secondary = LeatherCognac,
    onSecondary = IvoryCream,
    tertiary = BrassGoldBright,
    background = LeatherEspresso,
    onBackground = IvoryCream,
    surface = LeatherSaddle,
    onSurface = IvoryCream,
    onSurfaceVariant = MutedTan
)

@Composable
fun MyApplicationTheme(
    content: @Composable () -> Unit,
) {
    MaterialTheme(
        colorScheme = LeatherColorScheme,
        typography = Typography,
        content = content
    )
}

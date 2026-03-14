export interface ThemeConfig {
  name: string
  light: Record<string, string>
  dark: Record<string, string>
  fonts: {
    sans: string
    serif: string
    mono: string
  }
  radius: string
  shadows: Record<string, string>
  spacing: string
  tracking: string
}

/**
 * Applies a theme JSON config to the document as CSS custom properties.
 * Call this once on app init and again whenever the theme JSON changes.
 */
export function applyTheme(theme: ThemeConfig) {
  const root = document.documentElement

  // Apply light mode tokens to :root
  const lightStyle = root.style
  for (const [key, value] of Object.entries(theme.light)) {
    lightStyle.setProperty(`--${key}`, value)
  }

  // Apply fonts
  lightStyle.setProperty('--font-sans', theme.fonts.sans)
  lightStyle.setProperty('--font-serif', theme.fonts.serif)
  lightStyle.setProperty('--font-mono', theme.fonts.mono)

  // Apply radius
  lightStyle.setProperty('--radius', theme.radius)

  // Apply shadows
  for (const [key, value] of Object.entries(theme.shadows)) {
    if (key === 'DEFAULT') {
      lightStyle.setProperty('--shadow', value)
    } else {
      lightStyle.setProperty(`--shadow-${key}`, value)
    }
  }

  // Apply spacing & tracking
  lightStyle.setProperty('--spacing', theme.spacing)
  lightStyle.setProperty('--tracking-normal', theme.tracking)

  // Update or create dark mode style element
  let darkStyleEl = document.getElementById('theme-dark-vars')
  if (!darkStyleEl) {
    darkStyleEl = document.createElement('style')
    darkStyleEl.id = 'theme-dark-vars'
    document.head.appendChild(darkStyleEl)
  }

  const darkVars = Object.entries(theme.dark)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join('\n')

  // Include fonts/radius/shadows in dark too (they may differ per theme)
  const darkExtra = [
    `  --font-sans: ${theme.fonts.sans};`,
    `  --font-serif: ${theme.fonts.serif};`,
    `  --font-mono: ${theme.fonts.mono};`,
    `  --radius: ${theme.radius};`,
  ].join('\n')

  darkStyleEl.textContent = `.dark {\n${darkVars}\n${darkExtra}\n}`
}

/**
 * Loads a theme from a URL or object and applies it.
 */
export async function loadTheme(source: string | ThemeConfig) {
  if (typeof source === 'string') {
    const response = await fetch(source)
    const theme: ThemeConfig = await response.json()
    applyTheme(theme)
    return theme
  }
  applyTheme(source)
  return source
}

export const THEME_STORAGE_KEY = 'theme-preference'

export type ThemeMode = 'light' | 'dark'

export function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light'
  }
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (stored === 'dark' || stored === 'light') {
    return stored
  }
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

export function getStoredTheme(): ThemeMode {
  return readInitialTheme()
}

export function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement
  root.classList.toggle('dark', mode === 'dark')
}

export function applyStoredTheme(): void {
  applyTheme(readInitialTheme())
}

export function persistTheme(mode: ThemeMode): void {
  window.localStorage.setItem(THEME_STORAGE_KEY, mode)
  applyTheme(mode)
}

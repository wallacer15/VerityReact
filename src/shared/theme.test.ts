import { afterEach, describe, expect, it } from 'vitest'
import { getStoredTheme, persistTheme, THEME_STORAGE_KEY } from './theme'

describe('theme', () => {
  afterEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY)
    document.documentElement.classList.remove('dark')
  })

  it('persistTheme grava e aplica dark', () => {
    persistTheme('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('getStoredTheme lê valor salvo', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    expect(getStoredTheme()).toBe('dark')
  })
})

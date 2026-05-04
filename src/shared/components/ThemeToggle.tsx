import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { applyTheme, readInitialTheme, persistTheme, type ThemeMode } from '../theme'

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>(() => readInitialTheme())

  useEffect(() => {
    applyTheme(mode)
  }, [mode])

  function toggle() {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark'
    setMode(next)
    persistTheme(next)
  }

  return (
    <button
      type="button"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      aria-label={mode === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      onClick={toggle}
    >
      {mode === 'dark' ? <Sun className="h-[18px] w-[18px]" aria-hidden /> : <Moon className="h-[18px] w-[18px]" aria-hidden />}
    </button>
  )
}

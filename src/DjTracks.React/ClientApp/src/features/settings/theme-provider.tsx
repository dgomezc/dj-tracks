import { useEffect, useState, type ReactNode } from 'react'
import { ThemeContext } from './theme-context'
import { applyMode, isMode, isTheme, type ColorMode, type ThemeId } from './themes'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>(() => {
    const saved = document.documentElement.dataset.appTheme
    return isTheme(saved) ? saved : 'light-green'
  })
  const [mode, setMode] = useState<ColorMode>(() => {
    const saved = document.documentElement.dataset.appMode
    return isMode(saved) ? saved : 'system'
  })
  const [error, setError] = useState<string | null>(() =>
    document.documentElement.dataset.themeStorageError ? 'El navegador no permite leer la preferencia de modo.' : null)
  useEffect(() => {
    applyMode(mode)
    if (mode !== 'system') return
    const media = matchMedia('(prefers-color-scheme: dark)')
    const update = () => applyMode('system')
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [mode])
  function changeTheme(value: ThemeId) {
    setTheme(value)
    document.documentElement.dataset.appTheme = value
    setError(null)
    try {
      document.cookie = `djt-theme=${value}; path=/; max-age=31536000; SameSite=Lax`
      if (!document.cookie.split('; ').includes(`djt-theme=${value}`)) throw new Error('Cookies bloqueadas')
    } catch (failure) {
      console.warn('DJ Tracks: no se pudo guardar el tema.', failure)
      setError('El tema se aplica, pero no se pudo guardar la preferencia en una cookie.')
    }
  }
  function changeMode(value: ColorMode) {
    setMode(value)
    document.documentElement.dataset.appMode = value
    setError(null)
    try {
      if (value === 'system') localStorage.removeItem('bb-theme')
      else localStorage.setItem('bb-theme', value)
    } catch (failure) {
      console.warn('DJ Tracks: no se pudo guardar el modo.', failure)
      setError('El modo se aplica, pero no se pudo guardar la preferencia en este navegador.')
    }
  }
  return <ThemeContext.Provider value={{ theme, mode, error, changeTheme, changeMode }}>{children}</ThemeContext.Provider>
}

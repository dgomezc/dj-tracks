import { applyMode, isMode, isTheme } from './features/settings/themes'

const cookie = document.cookie.split('; ').find(item => item.startsWith('djt-theme='))?.slice('djt-theme='.length)
document.documentElement.dataset.appTheme = isTheme(cookie) ? cookie : 'light-green'
let mode: string | null = null
try { mode = localStorage.getItem('bb-theme') }
catch (error) {
  console.warn('DJ Tracks: no se pudo leer la preferencia de modo.', error)
  document.documentElement.dataset.themeStorageError = 'true'
}
const resolved = isMode(mode) ? mode : 'system'
document.documentElement.dataset.appMode = resolved
applyMode(resolved)

export const themes = [
  { id: 'light-green', name: 'Light Green' }, { id: 'radioactive', name: 'Radioactive' },
  { id: 'cyberpunk', name: 'Cyberpunk' }, { id: 'agentica-node', name: 'Agentica Node' },
  { id: 'bugchud', name: 'Bugchud!' }, { id: 'cyberpook', name: 'Cyberpook' }, { id: 'eslinks', name: 'ESLinks' },
] as const
export type ThemeId = typeof themes[number]['id']
export type ColorMode = 'light' | 'dark' | 'system'
export const isTheme = (id: string | undefined): id is ThemeId => themes.some(theme => theme.id === id)
export const isMode = (mode: string | null | undefined): mode is ColorMode =>
  mode === 'light' || mode === 'dark' || mode === 'system'

export function applyMode(mode: ColorMode) {
  const dark = mode === 'system' ? matchMedia('(prefers-color-scheme: dark)').matches : mode === 'dark'
  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
}

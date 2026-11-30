import { createContext, useContext } from 'react'
import type { ColorMode, ThemeId } from './themes'

export const ThemeContext = createContext<{
  theme: ThemeId; mode: ColorMode; error: string | null
  changeTheme: (theme: ThemeId) => void; changeMode: (mode: ColorMode) => void
} | null>(null)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('El tema debe estar dentro de ThemeProvider.')
  return context
}

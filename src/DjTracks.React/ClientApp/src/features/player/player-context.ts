import { createContext, useContext, type Dispatch, type RefObject } from 'react'
import type { PlayerAction, PlayerState } from './player-state'

export const PlayerContext = createContext<{
  state: PlayerState
  dispatch: Dispatch<PlayerAction>
  audio: RefObject<HTMLAudioElement | null>
} | null>(null)

export function usePlayer() {
  const context = useContext(PlayerContext)
  if (!context) throw new Error('El reproductor debe estar dentro de PlayerProvider.')
  return context
}

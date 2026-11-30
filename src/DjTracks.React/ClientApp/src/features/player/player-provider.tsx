import { useMemo, useReducer, useRef, type ReactNode } from 'react'
import { PlayerContext } from './player-context'
import { initialPlayer, playerReducer } from './player-state'

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(playerReducer, initialPlayer)
  const audio = useRef<HTMLAudioElement>(null)
  const value = useMemo(() => ({ state, dispatch, audio }), [state])
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

import { createContext, useContext } from 'react'
import type { Playlist, PlaylistReference } from '@/lib/contracts'

export type PlaylistDialog =
  | { kind: 'name'; playlist?: Playlist }
  | { kind: 'automatic'; playlist?: Playlist }
  | { kind: 'add'; track: PlaylistReference }

export const PlaylistsContext = createContext<{
  catalog: Playlist[] | null
  loading: boolean
  error: string | null
  revision: number
  refresh: () => void
  openDialog: (dialog: PlaylistDialog) => void
} | null>(null)

export function usePlaylists() {
  const value = useContext(PlaylistsContext)
  if (!value) throw new Error('Las playlists deben estar dentro de PlaylistsProvider.')
  return value
}

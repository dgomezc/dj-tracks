import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { Playlist } from '@/lib/contracts'
import { useResource } from '@/lib/use-resource'
import { PlaylistsContext, type PlaylistDialog } from './playlist-context'
import { PlaylistNameDialog } from './playlist-name-dialog'
import { AutomaticPlaylistDialog } from './automatic-playlist-dialog'
import { AddToPlaylist } from './add-to-playlist'

export function PlaylistsProvider({ children }: { children: ReactNode }) {
  const [revision, setRevision] = useState(0)
  const [dialog, setDialog] = useState<PlaylistDialog | null>(null)
  const { data, loading, error } = useResource<Playlist[]>('/api/playlists', revision)
  const refresh = useCallback(() => setRevision(value => value + 1), [])
  const close = () => setDialog(null)
  const value = useMemo(() => ({
    catalog: data, loading, error, revision, refresh, openDialog: setDialog,
  }), [data, loading, error, revision, refresh])
  return <PlaylistsContext.Provider value={value}>
    {children}
    {dialog?.kind === 'name' && <PlaylistNameDialog playlist={dialog.playlist} onClose={close} />}
    {dialog?.kind === 'automatic' && <AutomaticPlaylistDialog playlist={dialog.playlist} onClose={close} />}
    {dialog?.kind === 'add' && <AddToPlaylist track={dialog.track} onClose={close} />}
  </PlaylistsContext.Provider>
}

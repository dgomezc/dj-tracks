import { ListPlus, Play, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Alert, Busy, PageHeading } from '@/components/feedback'
import { IconButton } from '@/components/icon-button'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { errorMessage, query, request, send } from '@/lib/api'
import type { Playlist, PlaylistPlayback } from '@/lib/contracts'
import { createTrack, trackLocation } from '@/lib/track-urls'
import { useResource } from '@/lib/use-resource'
import { usePlayer } from '../player/player-context'
import { PlaylistCatalog } from './playlist-catalog'
import { usePlaylists } from './playlist-context'

export function PlaylistsPage() {
  const { id } = useParams()
  const { refresh } = usePlaylists()
  useEffect(refresh, [refresh, id])
  return id ? <PlaylistDetail key={id} id={id} /> : <>
    <PageHeading title="Playlists">Playlists M3U manuales y automáticas, compartidas con la UI Blazor.</PageHeading>
    <PlaylistCatalog />
  </>
}

function PlaylistDetail({ id }: { id: string }) {
  const { revision, refresh, openDialog } = usePlaylists()
  const { data: playlist, error: loadError, loading } = useResource<Playlist>(`/api/playlists/${encodeURIComponent(id)}`, revision)
  const { state, dispatch } = usePlayer()
  const [busy, setBusy] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const active = useRef(true)
  useEffect(() => { active.current = true; return () => { active.current = false } }, [])
  const navigate = useNavigate()

  async function run(action: () => Promise<void>) {
    if (busy) return
    setBusy(true); setError(null); setMessage(null)
    try { await action() }
    catch (failure) {
      const text = errorMessage(failure)
      if (active.current) setError(text)
    } finally { if (active.current) setBusy(false) }
  }
  async function loadQueue(entryId?: string, play = false) {
    const result = await request<PlaylistPlayback>(query(`/api/playlists/${id}/playback`, { entryId }))
    if (!active.current) return
    const tracks = result.tracks.map(item => createTrack(item.reference, item.details))
    if (play) {
      if (!tracks.length) throw new Error('La playlist no devolvió la canción solicitada.')
      dispatch({ type: 'play', track: tracks[0] })
      setMessage(`Reproduciendo ${tracks[0].details.fileName}.`)
    } else {
      const existing = new Set(state.queue.map(track => track.key))
      const added = new Set(tracks.filter(track => !existing.has(track.key)).map(track => track.key)).size
      dispatch({ type: 'enqueue', tracks })
      setMessage(`${added} canciones añadidas a la cola; ${tracks.length - added} ya estaban. La reproducción no se ha interrumpido.`)
    }
  }
  return <>
    <PageHeading title={playlist?.name ?? 'Playlist'}>Reproducir selecciona una canción; cargar añade toda la playlist sin interrumpir el audio.</PageHeading>
    <div className="mb-4 flex flex-wrap gap-2">
      <Button disabled={busy || loading || !playlist} onClick={() => void run(() => loadQueue())}>Cargar en cola</Button>
      <Button variant="outline" disabled={busy || loading || !playlist}
        onClick={() => { if (playlist) openDialog({ kind: 'name', playlist }) }}>Renombrar</Button>
      {playlist?.filters && <Button variant="outline" disabled={busy || loading}
        onClick={() => openDialog({ kind: 'automatic', playlist })}>Editar filtros y regenerar</Button>}
      <Button variant="outline" disabled={busy || loading} onClick={refresh}>Volver a cargar</Button>
      <Button variant="destructive" disabled={busy || loading || !playlist} onClick={() => setConfirmDelete(true)}>Borrar playlist</Button>
    </div>
    {loading && <Busy>Cargando playlist…</Busy>}
    {(error || loadError) && <Alert>{error || loadError}</Alert>}
    {message && <p role="status" className="my-3">{message}</p>}
    {playlist && <>
      {playlist.filters && <p className="mb-4 text-sm text-muted-foreground">
        Automática · Años: {playlist.filters.years.join(', ') || 'Todos'} · Estilos: {playlist.filters.styles.join(', ') || 'Todos'}
        {' · '}Remember: {playlist.filters.includeRemember ? 'Sí' : 'No'}.
        No admite altas ni bajas manuales; abrir, recargar y cargar resuelven el contenido actual.
      </p>}
      <h2 className="mb-3">{playlist.entries.length} canciones</h2>
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm" aria-label="Canciones de la playlist">
          <thead><tr><th>Fichero</th><th>Ubicación</th><th>Acciones</th></tr></thead>
          <tbody>{playlist.entries.map(entry => <tr key={entry.id}>
            <td className="break-words">{entry.track.fileName}</td>
            <td>{trackLocation(entry.track)}</td>
            <td><div className="flex gap-1">
              <IconButton icon={Play} variant="default" disabled={busy} label={`Reproducir ${entry.track.fileName}`}
                onClick={() => void run(() => loadQueue(entry.id, true))} />
              <IconButton icon={ListPlus} disabled={busy} label={`Añadir a la cola ${entry.track.fileName}`}
                onClick={() => void run(() => loadQueue(entry.id))} />
              {!playlist.filters && <IconButton icon={Trash2} disabled={busy} label={`Quitar de la playlist ${entry.track.fileName}`}
                onClick={() => void run(async () => {
                  await send<Playlist>(`/api/playlists/${id}/tracks/${entry.id}`, 'DELETE')
                  refresh()
                  if (active.current) setMessage('Canción quitada de la playlist. La cola y los archivos no cambian.')
                })} />}
            </div></td>
          </tr>)}
          {!playlist.entries.length && <tr><td colSpan={3}>Esta playlist está vacía.</td></tr>}
          </tbody>
        </table>
      </div>
    </>}
    <Dialog open={confirmDelete} onOpenChange={open => { if (!busy) setConfirmDelete(open) }}>
      <DialogContent showCloseButton={false} onInteractOutside={event => event.preventDefault()}>
        <DialogHeader><DialogTitle>Borrar playlist</DialogTitle>
          <DialogDescription>Se borrará «{playlist?.name}», pero no sus MP3 ni las canciones de la cola.</DialogDescription>
        </DialogHeader>
        {error && <Alert>{error}</Alert>}
        <DialogFooter><Button variant="outline" disabled={busy} onClick={() => setConfirmDelete(false)}>Cancelar</Button>
          <Button variant="destructive" disabled={busy} onClick={() => void run(async () => {
            await send<string>(`/api/playlists/${id}`, 'DELETE')
            refresh()
            if (active.current) navigate('/playlists')
          })}>{busy ? 'Borrando…' : 'Confirmar borrado'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </>
}

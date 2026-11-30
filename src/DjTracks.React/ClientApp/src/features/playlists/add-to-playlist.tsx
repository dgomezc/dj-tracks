import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Busy } from '@/components/feedback'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { errorMessage, send } from '@/lib/api'
import type { Playlist, PlaylistReference } from '@/lib/contracts'
import { usePlaylists } from './playlist-context'

export function AddToPlaylist({ track, onClose }: { track: PlaylistReference; onClose: () => void }) {
  const { catalog, loading, error: catalogError, refresh } = usePlaylists()
  useEffect(refresh, [refresh])
  const [selected, setSelected] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const manual = catalog?.filter(playlist => !playlist.filters)
  async function add() {
    if (busy || !selected) return
    setBusy(true); setError(null); setMessage(null)
    try {
      const result = await send<Playlist>(`/api/playlists/${selected}/tracks`, 'POST', { track })
      setMessage(`«${track.fileName}» está en «${result.name}». Si ya existía, no se ha duplicado.`)
      refresh()
    } catch (failure) { setError(errorMessage(failure)) }
    finally { setBusy(false) }
  }
  return <Sheet open onOpenChange={open => { if (!open && !busy) onClose() }}>
    <SheetContent className="overflow-y-auto" showCloseButton={!busy}>
      <SheetHeader><SheetTitle>Añadir a playlist</SheetTitle>
        <SheetDescription className="break-all">{track.fileName} · {track.library}</SheetDescription>
      </SheetHeader>
      <div className="space-y-4 p-4">
        {loading && <Busy>Cargando playlists…</Busy>}
        {(error || catalogError) && <Alert>{error || catalogError}</Alert>}
        {message && <p role="status" className="text-sm">{message}</p>}
        <label className="grid gap-2 text-sm">Playlist de destino
          <select value={selected} onChange={event => setSelected(event.target.value)} disabled={busy || loading}>
            <option value="">Selecciona una playlist</option>
            {manual?.map(playlist => <option key={playlist.id} value={playlist.id}>{playlist.name} ({playlist.entries.length})</option>)}
          </select>
        </label>
        <Button disabled={busy || !selected || loading || !manual?.some(item => item.id === selected)} onClick={() => void add()}>Guardar canción en playlist</Button>
        <Button variant="outline" disabled={busy || loading} onClick={refresh}>Recargar playlists</Button>
        {manual?.length === 0 && <p className="text-sm">No hay playlists manuales. Las automáticas se gestionan solo mediante filtros.</p>}
        <Link to="/playlists" onClick={onClose} className="block text-primary underline">Gestionar playlists</Link>
      </div>
    </SheetContent>
  </Sheet>
}

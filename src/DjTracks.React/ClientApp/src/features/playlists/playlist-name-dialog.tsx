import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert } from '@/components/feedback'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { errorMessage, send } from '@/lib/api'
import type { Playlist } from '@/lib/contracts'
import { usePlaylists } from './playlist-context'

export function PlaylistNameDialog({ playlist, onClose }: { playlist?: Playlist; onClose: () => void }) {
  const [name, setName] = useState(playlist?.name ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { refresh } = usePlaylists()
  const navigate = useNavigate()
  async function save(event: FormEvent) {
    event.preventDefault()
    if (busy) return
    setBusy(true); setError(null)
    try {
      const result = await send<Playlist>(playlist ? `/api/playlists/${playlist.id}` : '/api/playlists',
        playlist ? 'PUT' : 'POST', { name })
      refresh()
      onClose()
      if (!playlist) navigate(`/playlists/${result.id}`)
    } catch (failure) { setError(errorMessage(failure)) }
    finally { setBusy(false) }
  }
  return <Dialog open onOpenChange={open => { if (!open && !busy) onClose() }}>
    <DialogContent showCloseButton={false} onInteractOutside={event => event.preventDefault()}>
      <form className="space-y-5" onSubmit={event => void save(event)}>
        <DialogHeader><DialogTitle>{playlist ? 'Renombrar playlist' : 'Nueva playlist'}</DialogTitle>
          <DialogDescription>Escribe un nombre único de hasta 120 caracteres. Cancelar conserva los datos actuales.</DialogDescription>
        </DialogHeader>
        <label className="grid gap-2 text-sm">Nombre
          <input autoFocus required maxLength={120} value={name} onChange={event => setName(event.target.value)} disabled={busy} />
        </label>
        {error && <Alert>{error}</Alert>}
        <DialogFooter><Button type="button" variant="outline" disabled={busy} onClick={onClose}>Cancelar</Button>
          <Button type="submit" disabled={busy}>{busy ? 'Guardando…' : 'Aceptar'}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
}

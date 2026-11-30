import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Busy } from '@/components/feedback'
import { MultiSelect } from '@/components/multi-select'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { errorMessage, send } from '@/lib/api'
import type { AutomaticFilters, AutomaticOptions, Playlist } from '@/lib/contracts'
import { useResource } from '@/lib/use-resource'
import { usePlaylists } from './playlist-context'

export function AutomaticPlaylistDialog({ playlist, onClose }: { playlist?: Playlist; onClose: () => void }) {
  const [name, setName] = useState(playlist?.name ?? '')
  const [filters, setFilters] = useState<AutomaticFilters>(playlist?.filters ?? { years: [], styles: [], includeRemember: false })
  const [revision, setRevision] = useState(0)
  const options = useResource<AutomaticOptions>('/api/playlists/automatic/options', revision)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { refresh } = usePlaylists()
  const navigate = useNavigate()
  async function save(event: FormEvent) {
    event.preventDefault()
    if (busy || !options.data) return
    setBusy(true); setError(null)
    try {
      const result = await send<Playlist>(playlist ? `/api/playlists/${playlist.id}/automatic` : '/api/playlists/automatic',
        playlist ? 'PUT' : 'POST', { name, filters })
      refresh()
      onClose()
      if (!playlist) navigate(`/playlists/${result.id}`)
    } catch (failure) { setError(errorMessage(failure)) }
    finally { setBusy(false) }
  }
  return <Dialog open onOpenChange={open => { if (!open && !busy) onClose() }}>
    <DialogContent showCloseButton={false} className="max-h-[85dvh] overflow-y-auto"
      onInteractOutside={event => event.preventDefault()}>
      <form className="space-y-5" onSubmit={event => void save(event)}>
        <DialogHeader><DialogTitle>{playlist ? 'Editar filtros y regenerar' : 'Generar playlist automático'}</DialogTitle>
          <DialogDescription>Todas las coincidencias, sin límite ni selección aleatoria. La cola y el audio no cambian.</DialogDescription>
        </DialogHeader>
        {playlist ? <p>{playlist.name}</p> : <label className="grid gap-2 text-sm">Nombre
          <input autoFocus required maxLength={120} value={name} onChange={event => setName(event.target.value)} disabled={busy} />
        </label>}
        {options.loading && <Busy>Cargando filtros…</Busy>}
        <MultiSelect label="Años de la playlist" options={options.data?.years ?? []} selected={filters.years}
          disabled={busy || !options.data} onChange={years => setFilters({ ...filters, years })} />
        <MultiSelect label="Estilos de la playlist" options={options.data?.styles ?? []} selected={filters.styles}
          disabled={busy || !options.data} onChange={styles => setFilters({ ...filters, styles })} />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={filters.includeRemember}
          disabled={busy} onChange={event => setFilters({ ...filters, includeRemember: event.target.checked })} />
          Incluir Remember (Cortas y Largas)
        </label>
        <p className="text-sm text-muted-foreground">Sin selección = todos. Alternativas dentro de cada campo y coincidencia entre año y estilo.
          Remember no usa año/estilo. Orden: Tracks por año descendente, estilo y fichero; después Remember Cortas y Largas.
          Guardar filtros y regenerar fuerza un reescaneo y sustituye las entradas conservando la cola.</p>
        {(error || options.error) && <Alert>{error || options.error}</Alert>}
        <Button type="button" variant="ghost" disabled={busy || options.loading} onClick={() => setRevision(value => value + 1)}>Recargar opciones</Button>
        <DialogFooter><Button type="button" variant="outline" disabled={busy} onClick={onClose}>Cancelar</Button>
          <Button type="submit" disabled={busy || !options.data}>{busy ? 'Generando…' : playlist ? 'Guardar filtros y regenerar' : 'Generar'}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
}

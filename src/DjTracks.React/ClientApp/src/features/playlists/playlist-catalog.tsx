import { Pencil, Plus } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Alert, Busy } from '@/components/feedback'
import { IconButton } from '@/components/icon-button'
import { Button } from '@/components/ui/button'
import { usePlaylists } from './playlist-context'

export function PlaylistCatalog({ sidebar = false }: { sidebar?: boolean }) {
  const { catalog, loading, error, refresh, openDialog } = usePlaylists()
  return <section aria-label={sidebar ? 'Catálogo lateral de playlists' : 'Catálogo de playlists'} className="space-y-4">
    <div className="flex items-center justify-between gap-2"><h2>Playlists</h2>
      <IconButton icon={Plus} label="Nueva playlist manual" onClick={() => openDialog({ kind: 'name' })} />
    </div>
    <Button variant="outline" className="h-auto min-h-9 w-full whitespace-normal"
      onClick={() => openDialog({ kind: 'automatic' })}>Generar playlist automático</Button>
    <Button variant="ghost" size="sm" disabled={loading} onClick={refresh}>Recargar playlists</Button>
    {loading && <Busy>Cargando playlists…</Busy>}{error && <Alert>{error}</Alert>}
    {catalog && [false, true].map(automatic => {
      const items = catalog.filter(playlist => !!playlist.filters === automatic)
      return <div key={String(automatic)} className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground">{automatic ? 'Automáticas' : 'Manuales'}</h3>
        {!items.length && <p className="text-sm text-muted-foreground">No hay playlists {automatic ? 'automáticas' : 'manuales'}.</p>}
        <ul className="space-y-1">
          {items.map(playlist => <li key={playlist.id} className="flex min-w-0 items-center gap-1">
            <NavLink to={`/playlists/${playlist.id}`} className={({ isActive }) =>
              `min-w-0 flex-1 rounded-md p-2 text-sm break-words hover:bg-accent ${isActive ? 'bg-accent font-semibold' : ''}`}>
              {playlist.name} <span className="text-xs text-muted-foreground">({playlist.entries.length})</span>
            </NavLink>
            <IconButton icon={Pencil} label={`Renombrar ${playlist.name}`}
              onClick={() => openDialog({ kind: 'name', playlist })} />
          </li>)}
        </ul>
      </div>
    })}
  </section>
}

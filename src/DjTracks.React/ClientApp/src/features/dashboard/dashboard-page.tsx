import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Busy, PageHeading } from '@/components/feedback'
import { Button } from '@/components/ui/button'
import { query } from '@/lib/api'
import type { HistoryEntry, Library, LibrarySummary, PlaybackStatistics, PlaylistSummary } from '@/lib/contracts'
import { dateUtc, display } from '@/lib/format'
import { useResource } from '@/lib/use-resource'

export function DashboardPage() {
  const [days, setDays] = useState('30')
  const [revision, setRevision] = useState(0)
  const statistics = useResource<PlaybackStatistics>(query('/api/stats/dashboard', { days: days === 'all' ? null : days }), revision)
  const playlists = useResource<PlaylistSummary>('/api/playlists/summary', revision)
  return <>
    <PageHeading title="Inicio">Tu biblioteca y las escuchas de al menos 30 segundos. Los datos se actualizan al abrir Inicio o volver a cargar.</PageHeading>
    <div className="mb-6 flex flex-wrap gap-2">
      <select aria-label="Período de estadísticas" value={days} disabled={statistics.loading}
        onChange={event => setDays(event.target.value)}>
        <option value="7">Últimos 7 días</option><option value="30">Últimos 30 días</option><option value="all">Todo el historial</option>
      </select>
      <Button variant="outline" disabled={statistics.loading || playlists.loading} onClick={() => setRevision(value => value + 1)}>Volver a cargar</Button>
    </div>
    <h2>Biblioteca y playlists</h2>
    <p className="mb-4 text-sm text-muted-foreground">Recuento actual de MP3 y playlists M3U; no depende del período ni de PostgreSQL.</p>
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {(['Tracks', 'Sessions', 'Remember'] as const).map(library =>
        <LibrarySummaryCard key={library} library={library} revision={revision} />)}
      <section className="dashboard-card"><h3><Link to="/playlists">Playlists</Link></h3>
        {playlists.loading && <Busy>Contando…</Busy>}{playlists.error && <Alert>{playlists.error}</Alert>}
        {playlists.data && <><strong className="text-3xl">{(playlists.data.manualCount + playlists.data.automaticCount).toLocaleString('es-ES')}</strong>
          <p>{playlists.data.manualCount} manuales · {playlists.data.automaticCount} automáticas</p></>}
      </section>
    </div>
    <h2 className="mb-3">Reproducciones</h2>
    {statistics.loading && <Busy>Cargando estadísticas…</Busy>}
    {statistics.error && <><Alert>{statistics.error}</Alert><Link className="text-primary underline" to="/settings">Comprobar conexión en Configuración</Link></>}
    {statistics.data && <>
      <p><strong>{statistics.data.totalPlays.toLocaleString('es-ES')}</strong> escuchas · <strong>{statistics.data.uniqueFiles.toLocaleString('es-ES')}</strong> archivos diferentes en el período.</p>
      <p className="my-3 text-sm text-muted-foreground">
        {statistics.data.fromUtc ? `Desde ${dateUtc(statistics.data.fromUtc)}` : 'Todo el historial'}
        {' · '}hasta {dateUtc(statistics.data.untilUtc)}.
        Las referencias y metadatos son los guardados al escuchar, aunque después se mueva o retire el archivo.
      </p>
      <div className="grid gap-4 xl:grid-cols-2">
        <section className="dashboard-card"><h3>Más reproducidas</h3><p className="text-muted-foreground">Hasta 10 archivos, agrupados por biblioteca y ruta.</p>
          {!statistics.data.mostPlayed.length && <p>No hay reproducciones registradas en este período.</p>}
          <ol className="history-list">{statistics.data.mostPlayed.map(item =>
            <HistoryItem key={`${item.latestPlay.library}:${item.latestPlay.relativePath}`} track={item.latestPlay} count={item.playCount} />)}</ol>
        </section>
        <section className="dashboard-card"><h3>Últimas reproducidas</h3><p className="text-muted-foreground">Hasta 10 escuchas recientes; un archivo puede repetirse.</p>
          {!statistics.data.recentPlays.length && <p>No hay reproducciones registradas en este período.</p>}
          <ol className="history-list">{statistics.data.recentPlays.map(track => <HistoryItem key={track.eventId} track={track} />)}</ol>
        </section>
      </div>
    </>}
  </>
}

function LibrarySummaryCard({ library, revision }: { library: Library; revision: number }) {
  const { data, error, loading } = useResource<LibrarySummary>(query('/api/library/summary', { library }), revision)
  return <section className="dashboard-card"><h3><Link to={`/${library.toLowerCase()}`}>{library}</Link></h3>
    {loading && <Busy>Contando…</Busy>}{error && <Alert>{error}</Alert>}
    {data && <><strong className="text-3xl">{data.audioFiles.toLocaleString('es-ES')}</strong><p>{library === 'Sessions' ? 'MP3 de sesiones' : 'MP3'}</p></>}
  </section>
}

function HistoryItem({ track, count }: { track: HistoryEntry; count?: number }) {
  return <li className="space-y-1 break-words border-t py-3">
    <div className="flex flex-wrap justify-between gap-2"><strong>{track.title?.trim() || track.fileName}</strong>
      {count !== undefined && <span>{count} escuchas</span>}
    </div>
    <p>{display(track.artist)}</p><p className="text-xs text-muted-foreground">{track.library} · {track.relativePath}</p>
    <p className="text-xs text-muted-foreground">{count !== undefined ? 'Última: ' : ''}{dateUtc(track.playedAtUtc)}</p>
  </li>
}

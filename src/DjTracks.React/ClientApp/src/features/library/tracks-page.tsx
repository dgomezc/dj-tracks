import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Busy, PageHeading } from '@/components/feedback'
import { query } from '@/lib/api'
import type { TrackFilters, TrackListing } from '@/lib/contracts'
import { useResource } from '@/lib/use-resource'
import { FolderList, FolderNavigation } from './folder-navigation'
import { LibraryTable } from './library-table'
import { TrackFiltersPanel } from './track-filters'

export function TracksPage() {
  const [location, setLocation] = useState<{ year?: string; style?: string }>({})
  const [filters, setFilters] = useState<TrackFilters | null>(null)
  const [revision, setRevision] = useState(0)
  const url = filters
    ? query('/api/library/tracks/search', { year: filters.years, group: filters.groups, substyle: filters.substyles, includeMetadata: false })
    : query('/api/library/tracks', { ...location, includeMetadata: false })
  const { data, loading, error } = useResource<TrackListing>(url, revision)
  function navigate(year?: string, style?: string) { setFilters(null); setLocation({ year, style }) }
  return <>
    <PageHeading title="Tracks">Explora tu biblioteca por año y estilo.</PageHeading>
    <TrackFiltersPanel busy={loading} onApply={value => {
      setLocation({}); setFilters(value); setRevision(value => value + 1)
    }} onClear={() => navigate()} />
    <FolderNavigation year={location.year} folder={location.style} busy={loading} onNavigate={navigate}
      onReload={() => setRevision(value => value + 1)} />
    {filters && <p role="status" className="mb-3 text-sm">Filtros aplicados: {filters.years.join(', ') || 'Todos los años'} / {filters.groups.join(', ') || 'Todos los estilos'} / {filters.substyles.join(', ') || 'Todos los subestilos'}</p>}
    {loading && <Busy>Cargando biblioteca…</Busy>}
    {error && <><Alert>{error}</Alert><Link className="text-primary underline" to="/settings">Abrir Configuración</Link></>}
    {data && (!location.style && !filters ? <>
      <h2 className="mb-3">{location.year ? `Estilos de ${location.year}` : 'Años'}</h2>
      <FolderList folders={data.folders} onOpen={folder => location.year ? navigate(location.year, folder) : navigate(folder)}
        empty={`No hay carpetas de ${location.year ? 'estilos' : 'años'} en este nivel.`} />
    </> : <>
      <h2 className="mb-3">{filters ? 'Resultados filtrados' : `${location.year} / ${location.style}`} · {data.tracks.length} canciones</h2>
      <LibraryTable key={`${url}:${revision}`} files={data.tracks} library="Tracks"
        year={location.year} folder={location.style} showFolders={!!filters}
        emptyMessage={filters ? 'No hay canciones que coincidan con los filtros.' : 'No hay ficheros MP3 en este estilo.'} />
      <p className="mt-3 text-sm text-muted-foreground">Los tags ausentes se muestran como «Sin datos». Reproducir y encolar no esperan a los metadatos.</p>
    </>)}
  </>
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Busy, PageHeading } from '@/components/feedback'
import { query } from '@/lib/api'
import type { SessionListing } from '@/lib/contracts'
import { useResource } from '@/lib/use-resource'
import { FolderList, FolderNavigation } from './folder-navigation'
import { LibraryTable } from './library-table'

export function SessionsPage() {
  const [location, setLocation] = useState<{ year?: string; session?: string }>({})
  const [revision, setRevision] = useState(0)
  const url = query('/api/library/sessions', { ...location, includeMetadata: false })
  const { data, error, loading } = useResource<SessionListing>(url, revision)
  function navigate(year?: string, session?: string) { setLocation({ year, session }) }
  return <>
    <PageHeading title="Sessions">Explora las sesiones por año y carpeta. Añade sus MP3 a la cola.</PageHeading>
    <FolderNavigation year={location.year} folder={location.session} busy={loading} onNavigate={navigate}
      onReload={() => setRevision(value => value + 1)} />
    {loading && <Busy>Cargando sesiones…</Busy>}
    {error && <><Alert>{error}</Alert><Link className="text-primary underline" to="/settings">Abrir Configuración</Link></>}
    {data && (!location.session ? <>
      <h2 className="mb-3">{location.year ? `Sesiones de ${location.year}` : 'Años'}</h2>
      <FolderList folders={data.folders} onOpen={folder => location.year ? navigate(location.year, folder) : navigate(folder)}
        empty={`No hay carpetas de ${location.year ? 'sesiones' : 'años'} en este nivel.`} />
    </> : <>
      <h2 className="mb-3">{location.session} · {data.files.length} archivos MP3</h2>
      <LibraryTable key={`${url}:${revision}`} files={data.files} library="Sessions"
        year={location.year} folder={location.session} emptyMessage="No hay ficheros MP3 en esta sesión." />
      <p className="mt-3 text-sm text-muted-foreground">La onda se carga progresivamente; la carátula se lee del MP3.
        El tracklist se muestra en «Ahora suena» al reproducir una sesión.</p>
    </>)}
  </>
}

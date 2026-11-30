import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Busy, PageHeading } from '@/components/feedback'
import { Button } from '@/components/ui/button'
import { query } from '@/lib/api'
import type { RememberCategory, RememberListing } from '@/lib/contracts'
import { useResource } from '@/lib/use-resource'
import { LibraryTable } from './library-table'

export function RememberPage() {
  const [category, setCategory] = useState<RememberCategory>('Cortas')
  const [revision, setRevision] = useState(0)
  const url = query('/api/library/remember', { category, includeMetadata: false })
  const { data, loading, error } = useResource<RememberListing>(url, revision)
  return <>
    <PageHeading title="Remember">Explora Cortas y Largas. Reproduce sus MP3 o añádelos a la cola.</PageHeading>
    <nav aria-label="Categoría de Remember" className="mb-4 flex flex-wrap gap-2">
      {(['Cortas', 'Largas'] as const).map(value => <Button key={value} aria-pressed={category === value} disabled={loading}
        variant={category === value ? 'secondary' : 'outline'} onClick={() => setCategory(value)}>{value}</Button>)}
      <Button variant="ghost" onClick={() => setRevision(value => value + 1)} disabled={loading}>Volver a cargar</Button>
    </nav>
    {loading && <Busy>Cargando Remember…</Busy>}
    {error && <><Alert>{error}</Alert><Link className="text-primary underline" to="/settings">Abrir Configuración</Link></>}
    {data && <>
      <h2 className="mb-3">{category} · {data.files.length} archivos MP3</h2>
      <LibraryTable key={`${url}:${revision}`} files={data.files} library="Remember" category={category}
        emptyMessage="No hay ficheros MP3 en esta categoría de Remember." />
      <p className="mt-3 text-sm text-muted-foreground">Añadir no inicia ni interrumpe el audio. La ficha muestra la categoría de carpeta.</p>
    </>}
  </>
}

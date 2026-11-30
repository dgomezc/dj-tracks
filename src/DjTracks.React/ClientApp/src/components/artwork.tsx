import { Disc3 } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/button'
import { useResource } from '@/lib/use-resource'

export function Thumbnail({ url, title }: { url: string; title: string }) {
  const [failed, setFailed] = useState(false)
  return <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-md bg-muted text-center text-[10px] text-muted-foreground">
    {failed ? <span>Sin carátula o no disponible</span> : <Disc3 aria-hidden className="size-6" />}
    {!failed && <img className="absolute inset-0 size-full object-contain" src={url} alt={`Carátula de ${title}`}
      loading="lazy" decoding="async" width={64} height={64} onError={() => setFailed(true)} />}
  </div>
}

export function Artwork({ url, title, compact = false }: { url: string; title: string; compact?: boolean }) {
  const [revision, setRevision] = useState(0)
  const [failed, setFailed] = useState(false)
  const { data, error, loading } = useResource<{ dataUrl: string | null }>(url, revision)
  return <div className={compact ? 'size-16 shrink-0' : 'w-44 max-w-full shrink-0'}>
    <div className="flex aspect-square flex-col items-center justify-center gap-1 overflow-hidden rounded-md bg-muted text-center text-xs text-muted-foreground">
      {data?.dataUrl && !failed
        ? <img src={data.dataUrl} alt={`Carátula de ${title}`} className="size-full object-contain"
            onError={() => { console.warn('DJ Tracks: la imagen incrustada no se pudo mostrar.'); setFailed(true) }} />
        : <><Disc3 aria-hidden className="size-8" /><span>{loading ? 'Cargando…' : error || failed ? 'No disponible' : 'Sin carátula'}</span></>}
    </div>
    {!compact && (error || failed) && <div className="mt-2 text-sm" role="status">
      <p>{error || 'La imagen incrustada no se pudo mostrar.'}</p>
      <Button variant="outline" size="sm" onClick={() => { setFailed(false); setRevision(value => value + 1) }}>Reintentar carátula</Button>
    </div>}
  </div>
}

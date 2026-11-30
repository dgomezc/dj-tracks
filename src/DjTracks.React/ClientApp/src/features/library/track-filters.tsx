import { Alert, Busy } from '@/components/feedback'
import { MultiSelect } from '@/components/multi-select'
import { Button } from '@/components/ui/button'
import type { TrackFilterOptions, TrackFilters } from '@/lib/contracts'
import { useResource } from '@/lib/use-resource'
import { useState } from 'react'

export function TrackFiltersPanel({ onApply, onClear, busy }:
  { onApply: (filters: TrackFilters) => void; onClear: () => void; busy: boolean }) {
  const [open, setOpen] = useState(false)
  const [revision, setRevision] = useState(0)
  const [filters, setFilters] = useState<TrackFilters>({ years: [], groups: [], substyles: [] })
  const { data, error, loading } = useResource<TrackFilterOptions>(open ? '/api/library/tracks/filter-options' : null, revision)
  return <details className="mb-4 rounded-md border p-3" open={open}
    onToggle={event => {
      const next = event.currentTarget.open
      if (next && !open) setRevision(value => value + 1)
      setOpen(next)
    }}>
    <summary className="font-medium">Filtros</summary>
    <div className="mt-4 space-y-3">
      {loading && <Busy>Cargando filtros…</Busy>}{error && <Alert>{error}</Alert>}
      <div className="grid gap-3 sm:grid-cols-3">
        <MultiSelect label="Años" options={data?.years ?? []} selected={filters.years}
          disabled={busy || !data} onChange={years => setFilters({ ...filters, years })} />
        <MultiSelect label="Estilos / grupos" options={data?.groups ?? []} selected={filters.groups}
          disabled={busy || !data} onChange={groups => setFilters({ ...filters, groups })} />
        <MultiSelect label="Subestilos" options={['Instrumental', 'Vocal']} selected={filters.substyles}
          disabled={busy || !data} onChange={substyles => setFilters({ ...filters, substyles })} />
      </div>
      <p className="text-sm text-muted-foreground">Sin selección se incluyen todos. Alternativas dentro de cada campo y coincidencia entre campos.
        Instrumental o Vocal sin grupo incluye Day y Night.</p>
      <div className="flex flex-wrap gap-2">
        <Button disabled={busy || !data} onClick={() => onApply(filters)}>Aplicar filtros</Button>
        <Button variant="outline" disabled={busy} onClick={() => {
          setFilters({ years: [], groups: [], substyles: [] }); onClear()
        }}>Limpiar filtros y volver a años</Button>
        {error && <Button variant="outline" onClick={() => setRevision(value => value + 1)}>Recargar opciones</Button>}
      </div>
    </div>
  </details>
}

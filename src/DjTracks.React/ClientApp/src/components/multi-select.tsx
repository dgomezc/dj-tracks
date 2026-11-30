import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/button'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'

export function MultiSelect({ label, options, selected, onChange, disabled = false }:
  { label: string; options: string[]; selected: string[]; onChange: (value: string[]) => void; disabled?: boolean }) {
  const [search, setSearch] = useState('')
  const choices = [...new Set([...options, ...selected])]
  const filtered = choices.filter(option => option.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
  return <div className="min-w-0 space-y-1">
    <span className="text-sm font-medium">{label}</span>
    <Popover><PopoverTrigger asChild>
      <Button variant="outline" disabled={disabled} aria-label={label}
        className="w-full justify-between overflow-hidden">
        <span className="truncate">{selected.length ? selected.join(', ') : 'Todos'}</span>
        <ChevronDown aria-hidden className="size-4 shrink-0" />
      </Button>
    </PopoverTrigger><PopoverContent className="w-72 max-w-[90vw] space-y-3">
      <input aria-label={`Buscar ${label.toLowerCase()}`} placeholder="Buscar…" className="w-full"
        value={search} onChange={event => setSearch(event.target.value)} />
      <div className="flex gap-2">
        <Button size="sm" variant="ghost" onClick={() => onChange(choices)}>Seleccionar todo</Button>
        <Button size="sm" variant="ghost" onClick={() => onChange([])}>Limpiar</Button>
      </div>
      <fieldset aria-label={label} className="max-h-60 space-y-2 overflow-auto">
        {filtered.map(option => <label key={option} className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={selected.includes(option)} onChange={event =>
            onChange(event.target.checked ? [...selected, option] : selected.filter(item => item !== option))} />
          {option}
        </label>)}
        {!filtered.length && <p className="text-sm">Sin resultados</p>}
      </fieldset>
    </PopoverContent></Popover>
  </div>
}

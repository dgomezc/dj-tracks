import { Folder } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function FolderNavigation({ year, folder, busy, onNavigate, onReload }:
  { year?: string; folder?: string; busy: boolean; onNavigate: (year?: string, folder?: string) => void; onReload: () => void }) {
  return <nav aria-label="Ruta de la biblioteca" className="mb-4 flex flex-wrap items-center gap-2">
    <Button variant="ghost" onClick={() => onNavigate()} disabled={busy}>Años</Button>
    {year && <><span>/</span><Button variant="ghost" onClick={() => onNavigate(year)} disabled={busy}>{year}</Button></>}
    {folder && <span className="break-all">/ {folder}</span>}
    <Button variant="outline" disabled={busy} onClick={onReload}>Volver a cargar</Button>
  </nav>
}

export function FolderList({ folders, onOpen, empty }: { folders: string[]; onOpen: (folder: string) => void; empty: string }) {
  return folders.length ? <div className="flex flex-wrap gap-2">
    {folders.map(folder => <Button key={folder} variant="outline" className="h-auto min-h-9 whitespace-normal"
      onClick={() => onOpen(folder)}><Folder aria-hidden className="size-4 shrink-0" />{folder}</Button>)}
  </div> : <p className="rounded-md border p-4 text-sm">{empty}</p>
}

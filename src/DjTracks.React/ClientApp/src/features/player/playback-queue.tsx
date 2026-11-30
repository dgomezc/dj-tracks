import { AudioLines, Play, Trash2 } from 'lucide-react'
import { IconButton } from '@/components/icon-button'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { trackLocation, trackTitle } from '@/lib/track-urls'
import { usePlayer } from './player-context'

export function PlaybackQueue({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { state, dispatch } = usePlayer()
  return <Sheet open={open} onOpenChange={onOpenChange}><SheetContent className="overflow-y-auto">
    <SheetHeader><SheetTitle>Cola ({state.queue.length})</SheetTitle>
      <SheetDescription>Canciones pendientes de reproducir.</SheetDescription>
    </SheetHeader>
    <div className="space-y-4 p-4">
      <Button variant="outline" disabled={!state.queue.length} onClick={() => dispatch({ type: 'clear' })}>Vaciar cola</Button>
      {!state.queue.length && <p className="text-sm text-muted-foreground">La cola está vacía. Añade audio desde Tracks, Sessions o Remember.</p>}
      {state.queue.map(track => <div key={track.key} className="flex items-center gap-2 rounded-md p-1">
        <IconButton label={`Reproducir de la cola ${trackTitle(track)}`}
          icon={state.currentKey === track.key ? AudioLines : Play}
          variant={state.currentKey === track.key ? 'secondary' : 'ghost'}
          onClick={() => dispatch({ type: 'select', key: track.key })} />
        <div className="min-w-0 flex-1 break-words text-sm"><p className="font-medium">{trackTitle(track)}</p>
          <p className="text-muted-foreground">{track.details.artists.join(', ')}</p>
          <p className="text-xs text-muted-foreground">{trackLocation(track.reference)}</p>
        </div>
        <IconButton icon={Trash2} label={`Quitar de la cola ${trackTitle(track)}`}
          onClick={() => dispatch({ type: 'remove', key: track.key })} />
      </div>)}
    </div>
  </SheetContent></Sheet>
}

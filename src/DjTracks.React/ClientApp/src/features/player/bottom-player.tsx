import { ListMusic, Pause, Play, Plus, Repeat, Repeat1, Shuffle, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Artwork } from '@/components/artwork'
import { IconButton } from '@/components/icon-button'
import { time } from '@/lib/format'
import { trackLocation, trackTitle } from '@/lib/track-urls'
import { usePlaylists } from '../playlists/playlist-context'
import { canMove } from './player-state'
import { usePlayer } from './player-context'
import { usePlayback } from './use-playback'
import { Waveform } from './waveform'

export function BottomPlayer({ queueOpen, toggleQueue }: { queueOpen: boolean; toggleQueue: () => void }) {
  const { state, dispatch, audio } = usePlayer()
  const { openDialog } = usePlaylists()
  const playback = usePlayback()
  const { current, elapsed, duration } = playback
  const [unavailable, setUnavailable] = useState(false)
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!root.current) return
    const element = root.current
    const resize = new ResizeObserver(() =>
      document.documentElement.style.setProperty('--player-height', `${element.offsetHeight}px`))
    resize.observe(element)
    return () => { resize.disconnect(); document.documentElement.style.removeProperty('--player-height') }
  }, [])
  const silent = playback.muted || playback.volume === 0
  const repeatLabel = state.repeat === 'off' ? 'Bucle desactivado. Activar bucle de cola'
    : state.repeat === 'all' ? 'Bucle: cola. Cambiar a canción' : 'Bucle: canción. Desactivar'
  return <footer ref={root} className="player-bar" aria-label="Reproductor">
    <audio ref={audio} id="djtracks-audio" preload="metadata" />
    <div className="flex min-w-0 items-center gap-3">
      {current && <Artwork key={current.urls.artwork} url={current.urls.artwork} title={trackTitle(current)} compact />}
      <div className="min-w-0 flex-1 text-sm">
        <p className="truncate font-semibold" title={current && trackTitle(current)}>{current ? trackTitle(current) : 'Selecciona una canción'}</p>
        <p className="truncate text-muted-foreground">{current?.details.artists.join(', ') || 'Tracks · Sessions · Remember'}</p>
        {current && <p className="mt-1 truncate text-xs text-muted-foreground" title={trackLocation(current.reference)}>
          {trackLocation(current.reference)}
        </p>}
      </div>
      <div className="shrink-0 text-right text-xs tabular-nums" aria-label="Tiempo de reproducción">
        <p><strong>{time(elapsed)}</strong> / {time(duration || null)}</p>
        <p className="text-muted-foreground">−{time(duration ? duration - elapsed : null)} restante</p>
      </div>
    </div>
    <div className="player-wave-area min-w-0">
      {current ? <>
        <Waveform key={state.generation} url={current.urls.waveform} duration={duration} onUnavailable={setUnavailable} />
        <div className="mt-1 flex justify-between text-[10px] text-muted-foreground tabular-nums" aria-hidden>
          {[0, 1, 2, 3, 4, 5].map(tick => <span key={tick}>{time(duration ? duration * tick / 5 : null)}</span>)}
        </div>
        {unavailable && <input type="range" min={0} max={100} step={0.1} value={duration ? elapsed * 100 / duration : 0}
          className="w-full" aria-label="Posición de reproducción" disabled={!duration}
          onChange={event => playback.seek(Number(event.target.value) * duration / 100)} />}
      </> : <p className="py-4 text-center text-sm text-muted-foreground">La forma de onda aparecerá al reproducir</p>}
    </div>
    <div className="player-controls">
      <div className="flex items-center justify-between gap-1">
        <IconButton icon={Plus} label="Añadir a playlist (solo Tracks y Remember)" disabled={!current || current.reference.library === 'Sessions'}
          onClick={() => { if (current && current.reference.library !== 'Sessions') openDialog({ kind: 'add', track: current.reference }) }} />
        <IconButton icon={Shuffle} label={state.shuffle ? 'Desactivar reproducción aleatoria' : 'Activar reproducción aleatoria'}
          aria-pressed={state.shuffle} className={state.shuffle ? 'text-primary' : ''}
          onClick={() => dispatch({ type: 'shuffle', seed: crypto.getRandomValues(new Uint32Array(1))[0] })} />
        <IconButton icon={SkipBack} label="Canción anterior" disabled={!canMove(state, -1)} onClick={() => dispatch({ type: 'move', direction: -1 })} />
        <IconButton icon={playback.paused ? Play : Pause} label={playback.paused ? 'Reproducir' : 'Pausar'}
          variant="default" className="size-11 rounded-full" disabled={!current} onClick={playback.toggle} />
        <IconButton icon={SkipForward} label="Canción siguiente" disabled={!canMove(state, 1)} onClick={() => dispatch({ type: 'move', direction: 1 })} />
        <IconButton icon={state.repeat === 'one' ? Repeat1 : Repeat} label={repeatLabel}
          className={state.repeat !== 'off' ? 'text-primary' : ''} aria-pressed={state.repeat !== 'off'} onClick={() => dispatch({ type: 'repeat' })} />
        <div className="relative"><IconButton icon={ListMusic} label={queueOpen ? 'Cerrar cola' : 'Abrir cola'}
          aria-expanded={queueOpen} onClick={toggleQueue} />
          <span className="pointer-events-none absolute -top-1 right-0 text-[10px]" aria-hidden>{state.queue.length}</span>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-center gap-2">
        <IconButton icon={silent ? VolumeX : Volume2} label={silent ? 'Restaurar sonido' : 'Silenciar'}
          aria-pressed={silent} size="icon-sm" onClick={playback.toggleMute} />
        <input type="range" aria-label="Volumen" className="min-w-0 flex-1" min={0} max={100} step={1}
          value={playback.volume} onChange={event => playback.changeVolume(Number(event.target.value))} />
        <span className="w-10 text-right text-xs tabular-nums">{silent ? 0 : playback.volume} %</span>
      </div>
    </div>
    {(playback.error || playback.statisticsError) && <div className="col-span-full space-y-1 text-sm text-destructive" role="alert">
      {playback.error && <p>{playback.error}</p>}{playback.statisticsError && <p>{playback.statisticsError}</p>}
    </div>}
  </footer>
}

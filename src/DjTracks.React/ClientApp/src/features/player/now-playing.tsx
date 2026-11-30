import { useEffect } from 'react'
import { Artwork } from '@/components/artwork'
import { Alert } from '@/components/feedback'
import { errorMessage, isCancelled, request } from '@/lib/api'
import type { TrackFile } from '@/lib/contracts'
import { display, time } from '@/lib/format'
import { trackLocation, trackTitle } from '@/lib/track-urls'
import { usePlayer } from './player-context'
import { SessionTracklistPanel } from './session-tracklist'

export function NowPlaying() {
  const { state, dispatch } = usePlayer()
  const current = state.queue.find(track => track.key === state.currentKey)
  const pendingTrack = current?.details.metadataPending ? current : null
  const pendingKey = pendingTrack?.key
  const pendingUrl = pendingTrack?.urls.metadata

  useEffect(() => {
    if (!pendingKey || !pendingUrl) return
    const controller = new AbortController()
    request<TrackFile>(pendingUrl, { signal: controller.signal }).then(details => {
      if (!controller.signal.aborted) dispatch({ type: 'details', key: pendingKey, details })
    }).catch(error => {
      if (!controller.signal.aborted && !isCancelled(error)) {
        dispatch({ type: 'metadataError', key: pendingKey, warning: errorMessage(error) })
      }
    })
    return () => controller.abort()
  }, [pendingKey, pendingUrl, dispatch])

  return <section aria-label="Ahora suena" className="mb-6 rounded-lg border bg-card p-5 text-card-foreground">
    <h2 className="mb-4">Ahora suena</h2>
    {!current ? <p className="text-sm text-muted-foreground">Selecciona una canción para ver su carátula e información.</p>
      : <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[1_1_420px] flex-wrap gap-5">
          <Artwork key={current.urls.artwork} url={current.urls.artwork} title={trackTitle(current)} />
          <div className="min-w-0 flex-[1_1_220px] space-y-1 break-words text-sm">
            <h3 className="text-xl font-semibold">{trackTitle(current)}</h3>
            <p>Artista: {display(current.details.artists.join(', '))}</p>
            <p>Álbum: {display(current.details.album)}</p>
            <p>{trackLocation(current.reference)}</p>
            <p>Duración: {current.details.metadataPending ? 'Cargando…' : current.details.durationSeconds === null ? 'Sin datos' : time(current.details.durationSeconds)}</p>
            <p>Fichero: {current.details.fileName}</p>
            {current.details.warning && <Alert warning>{current.details.warning}</Alert>}
          </div>
        </div>
        {current.reference.library === 'Sessions' &&
          <SessionTracklistPanel key={current.key} track={current} />}
      </div>}
  </section>
}

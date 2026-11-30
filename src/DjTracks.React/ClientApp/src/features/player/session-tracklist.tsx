/* eslint-disable react-hooks/immutability -- currentTime pertenece al elemento de audio DOM compartido. */
import { Bookmark, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Alert, Busy } from '@/components/feedback'
import { Button } from '@/components/ui/button'
import { errorMessage, send } from '@/lib/api'
import type { SessionMark, SessionTracklist } from '@/lib/contracts'
import { time } from '@/lib/format'
import type { PlayableTrack } from '@/lib/track-urls'
import { useResource } from '@/lib/use-resource'
import { usePlayer } from './player-context'

export function SessionTracklistPanel({ track }: { track: PlayableTrack }) {
  const { audio, state, dispatch } = usePlayer()
  const [revision, setRevision] = useState(0)
  const { data, loading, error } = useResource<SessionTracklist>(track.urls.tracklist, revision)
  const marksResult = useResource<SessionMark[]>(data?.content?.trim() ? track.urls.marks : null, revision)
  const [savedMarks, setSavedMarks] = useState<SessionMark[] | null>(null)
  const [saving, setSaving] = useState(false)
  const [marksError, setMarksError] = useState<string | null>(null)
  const mounted = useRef(true)
  useEffect(() => { mounted.current = true; return () => { mounted.current = false } }, [])
  const marks = savedMarks ?? marksResult.data ?? []
  const lines = useMemo(() => data?.content?.replace(/\r\n?/g, '\n').split('\n') ?? [], [data?.content])
  const duplicates = useMemo(() => {
    const seen = new Set<string>()
    const repeated = new Set<string>()
    for (const line of lines) {
      if (line.trim() && seen.has(line)) repeated.add(line)
      seen.add(line)
    }
    return repeated
  }, [lines])
  const orphanCount = marks.filter(mark => !lines.includes(mark.line)).length
  const marksReady = marksResult.data !== null && !marksResult.loading && !marksResult.error

  useEffect(() => {
    const visible = (savedMarks ?? marksResult.data ?? [])
      .filter(mark => lines.includes(mark.line) && !duplicates.has(mark.line))
    dispatch({ type: 'marks', key: track.key, marks: visible })
    return () => dispatch({ type: 'marks', key: track.key, marks: [] })
  }, [savedMarks, marksResult.data, lines, duplicates, dispatch, track.key])

  function reload() {
    setSavedMarks(null)
    setMarksError(null)
    setRevision(value => value + 1)
  }
  function seek(seconds: number) {
    const element = audio.current
    if (!element || element.dataset.playbackVersion !== String(state.generation)
      || !Number.isFinite(element.duration) || seconds > element.duration) {
      setMarksError('El audio no está listo o la marca supera su duración.')
      return
    }
    element.currentTime = seconds
  }
  async function save(line: string, remove: boolean) {
    if (saving || track.reference.library !== 'Sessions' || !marksReady) return
    const element = audio.current
    if (!remove && (!element || element.readyState === 0 || !Number.isFinite(element.currentTime)
      || element.dataset.playbackVersion !== String(state.generation))) {
      setMarksError('El audio no está listo o ha cambiado. Vuelve a intentarlo.')
      return
    }
    const reference = track.reference
    setSaving(true)
    setMarksError(null)
    try {
      const result = await send<SessionMark[]>('/api/library/sessions/marks', 'PUT', {
        year: reference.year, session: reference.session, fileName: reference.fileName,
        line, seconds: remove ? null : element!.currentTime,
      })
      if (mounted.current) setSavedMarks(result)
    } catch (failure) {
      const message = errorMessage(failure)
      if (mounted.current) setMarksError(message)
    } finally { if (mounted.current) setSaving(false) }
  }
  return <section aria-label="Tracklist de la sesión" className="min-w-0 flex-[1_1_320px] space-y-3">
    <div className="flex flex-wrap items-center gap-3"><h3 className="font-semibold">Tracklist</h3>
      <Button variant="ghost" size="sm" onClick={reload} disabled={loading || saving}>Volver a cargar tracklist</Button>
    </div>
    {loading ? <Busy>Cargando tracklist…</Busy> : error ? <Alert warning>{error}</Alert>
      : !data?.fileName ? <p className="text-sm text-muted-foreground">No hay un TXT de tracklist compatible junto a esta sesión.</p>
        : <><p className="break-all text-sm text-muted-foreground">Fichero: {data.fileName}</p>
          {!data.content?.trim() ? <p>El tracklist está vacío.</p> : <>
            {marksResult.loading && <Busy>Cargando marcas…</Busy>}
            {(marksError || marksResult.error) && <Alert warning>{marksError || marksResult.error}</Alert>}
            {duplicates.size > 0 && <p className="text-sm">Hay líneas duplicadas: no se pueden marcar ni usar sus marcas hasta que sean únicas.</p>}
            {orphanCount > 0 && <p className="text-sm">Hay {orphanCount} marcas de líneas que ya no están en el TXT. Se conservan por si restauras el texto original.</p>}
            <div className="max-h-96 overflow-auto rounded-md border bg-muted p-3" aria-label="Contenido del tracklist">
              {lines.map((line, index) => {
                const mark = marks.find(item => item.line === line)
                const enabled = marksReady && !saving && !!line.trim() && !duplicates.has(line)
                return <div key={index} className="flex min-h-8 items-center gap-2">
                  {mark && enabled
                    ? <button className="min-w-0 flex-1 text-left whitespace-pre-wrap text-primary [overflow-wrap:anywhere]"
                        onClick={() => seek(mark.seconds)}>{line}</button>
                    : <span className="min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]">{line}</span>}
                  {mark && <span className="text-xs tabular-nums">{time(mark.seconds)}</span>}
                  {!!line.trim() && <div className="flex shrink-0">
                    <button className="mark-action" disabled={!enabled} aria-label={`${mark ? 'Sustituir marca de' : 'Marcar'} ${line}`}
                      onClick={() => void save(line, false)}>
                      <Bookmark aria-hidden className="size-4" />
                      <span role="tooltip">{mark ? 'Sustituir marca por posición actual' : 'Marcar posición actual'}</span>
                    </button>
                    {mark && <button className="mark-action" disabled={!enabled} aria-label={`Borrar marca de ${line}`}
                      onClick={() => void save(line, true)}><Trash2 aria-hidden className="size-4" />
                      <span role="tooltip">Borrar marca</span>
                    </button>}
                  </div>}
                </div>
              })}
            </div>
          </>}
        </>}
  </section>
}

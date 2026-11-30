/* eslint-disable react-hooks/immutability -- currentTime pertenece al elemento de audio DOM compartido. */
import { useEffect, useRef, useState } from 'react'
import { errorMessage, isCancelled } from '@/lib/api'
import { time } from '@/lib/format'
import { usePlayer } from './player-context'
import { drawWaveform, type WaveformData } from './waveform-canvas'
import { readWaveform } from './waveform-stream'

export function Waveform({ url, duration, onUnavailable }:
  { url: string; duration: number; onUnavailable: (value: boolean) => void }) {
  const { audio, state } = usePlayer()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const element = canvas.current
    const media = audio.current
    if (!element || !media) return
    const controller = new AbortController()
    const data: WaveformData = { peaks: [], loaded: 0, duration: 0 }
    let frame = 0
    let failed = false
    setError(null)
    setProgress(0)
    onUnavailable(false)
    function draw() {
      if (failed || !element || !media) return
      try { drawWaveform(element, media, data) }
      catch (failure) {
        failed = true
        setError(errorMessage(failure))
        onUnavailable(true)
      }
    }
    function animate() {
      frame = 0
      draw()
      if (!media?.paused && !media?.ended) frame = requestAnimationFrame(animate)
    }
    function start() { if (!frame) frame = requestAnimationFrame(animate) }
    for (const event of ['timeupdate', 'loadedmetadata', 'seeked', 'pause']) media.addEventListener(event, draw)
    media.addEventListener('play', start)
    const resize = new ResizeObserver(draw)
    resize.observe(element)
    const theme = new MutationObserver(draw)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-app-theme'] })
    readWaveform(url, controller.signal, chunk => {
      if (controller.signal.aborted) return
      if (data.peaks.length !== chunk.totalPeakCount) data.peaks = new Array<number>(chunk.totalPeakCount).fill(0)
      for (let i = 0; i < chunk.peaks.length; i++) data.peaks[chunk.startIndex + i] = chunk.peaks[i]
      data.loaded = Math.max(data.loaded, chunk.startIndex + chunk.peaks.length)
      data.duration = chunk.durationSeconds
      setProgress(chunk.isComplete ? 100 : Math.min(99, Math.floor(data.loaded * 100 / chunk.totalPeakCount)))
      draw()
    }).catch(failure => {
      if (controller.signal.aborted || isCancelled(failure)) return
      setError(errorMessage(failure))
      onUnavailable(true)
    })
    return () => {
      controller.abort()
      cancelAnimationFrame(frame)
      resize.disconnect()
      theme.disconnect()
      for (const event of ['timeupdate', 'loadedmetadata', 'seeked', 'pause']) media.removeEventListener(event, draw)
      media.removeEventListener('play', start)
    }
  }, [url, audio, onUnavailable, state.generation])

  function seek(seconds: number) {
    if (audio.current && duration > 0) audio.current.currentTime = Math.min(duration, Math.max(0, seconds))
  }
  return <div>
    <div className="relative h-14">
      <canvas ref={canvas} className="block h-full w-full cursor-crosshair" tabIndex={0} role="slider"
        aria-label="Forma de onda. Usa las flechas para buscar" aria-valuemin={0} aria-valuemax={100}
        aria-valuenow={0} onClick={event => {
          const bounds = event.currentTarget.getBoundingClientRect()
          seek((event.clientX - bounds.left) / bounds.width * duration)
        }} onKeyDown={event => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
          event.preventDefault()
          seek(event.key === 'Home' ? 0 : event.key === 'End' ? duration
            : (audio.current?.currentTime ?? 0) + (event.key === 'ArrowRight' ? 5 : -5))
        }} />
      {duration > 0 && state.marks.filter(mark => mark.seconds <= duration).map(mark =>
        <button key={mark.line} type="button" className="waveform-mark"
          style={{ left: `${mark.seconds / duration * 100}%` }} aria-label={`Saltar a ${mark.line}`}
          title={`${mark.line} · ${time(mark.seconds)}`} onClick={() => seek(mark.seconds)} />)}
      {progress < 100 && !error && <progress className="absolute inset-x-0 bottom-0 h-1 w-full"
        aria-label="Generando forma de onda" value={progress} max={100} />}
    </div>
    {error && <p role="status" className="text-xs text-destructive">{error}</p>}
  </div>
}

/* eslint-disable react-hooks/immutability -- Se modifica el elemento DOM compartido, no el estado de React. */
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { errorMessage, send } from '@/lib/api'
import { usePlayer } from './player-context'

export function usePlayback() {
  const { state, dispatch, audio } = usePlayer()
  const current = state.queue.find(track => track.key === state.currentKey)
  const [paused, setPaused] = useState(true)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [statisticsError, setStatisticsError] = useState<string | null>(null)
  const [volume, setVolume] = useState(70)
  const [muted, setMuted] = useState(false)
  const lastAudibleVolume = useRef(70)
  const getCurrent = useEffectEvent(() => current)

  const play = useEffectEvent(async (generation: number) => {
    const element = audio.current
    if (!element?.getAttribute('src')) return
    setError(null)
    try { await element.play() }
    catch (failure) {
      if (element.dataset.playbackVersion !== String(generation)) return
      if (failure instanceof DOMException && failure.name === 'AbortError') return
      console.warn('DJ Tracks: fallo al iniciar el audio.', failure)
      setError(failure instanceof DOMException && failure.name === 'NotAllowedError'
        ? 'El navegador ha bloqueado el inicio automático. Pulsa Reproducir para escuchar.'
        : 'No se pudo iniciar el audio. Comprueba el archivo y vuelve a pulsar Reproducir.')
    }
  })

  useEffect(() => {
    const element = audio.current
    if (!element) return
    const track = getCurrent()
    let active = true
    let tracking = false
    let listened = 0
    let reported = false
    let lastMedia = 0
    let lastClock = performance.now()
    const generation = state.generation
    const eventId = crypto.randomUUID()
    setPaused(true)
    setElapsed(0)
    setDuration(0)
    setError(null)
    setStatisticsError(null)
    const resetSample = () => { lastMedia = element.currentTime; lastClock = performance.now() }
    const sample = (final = false) => {
      const now = performance.now()
      const mediaDelta = element.currentTime - lastMedia
      if (tracking && (!element.paused || final) && !element.seeking
        && mediaDelta > 0 && mediaDelta <= (now - lastClock) / 1000 + 0.25) listened += mediaDelta
      lastMedia = element.currentTime
      lastClock = now
      if (listened < 30 || reported || !track) return
      reported = true
      const reference = track.reference
      const details = getCurrent()?.details ?? track.details
      const playback = {
        eventId, library: reference.library, fileName: reference.fileName,
        year: reference.library === 'Remember' ? null : reference.year,
        style: reference.library === 'Tracks' ? reference.style : null,
        category: reference.library === 'Remember' ? reference.category : null,
        sessionFolder: reference.library === 'Sessions' ? reference.session : null,
        title: details.title, artists: details.artists,
      }
      send<string>('/api/stats/plays', 'POST', { playback }).catch(failure => {
        errorMessage(failure)
        if (active) setStatisticsError('No se pudo guardar esta reproducción en las estadísticas. El audio continúa.')
      })
    }
    const updateTime = () => {
      setElapsed(element.currentTime)
      setDuration(Number.isFinite(element.duration) ? element.duration : 0)
    }
    const listeners: (() => void)[] = []
    const listen = (name: keyof HTMLMediaElementEventMap, handler: () => void) => {
      element.addEventListener(name, handler)
      listeners.push(() => element.removeEventListener(name, handler))
    }
    listen('loadedmetadata', updateTime)
    listen('durationchange', updateTime)
    listen('timeupdate', () => { sample(); updateTime() })
    listen('playing', () => { tracking = true; resetSample(); setPaused(false); setError(null) })
    listen('pause', () => { sample(true); tracking = false; setPaused(true) })
    listen('waiting', () => { sample(true); tracking = false })
    listen('seeking', () => { tracking = false; resetSample() })
    listen('seeked', () => { resetSample(); tracking = !element.paused; updateTime() })
    listen('ended', () => { sample(true); tracking = false; setPaused(true); dispatch({ type: 'ended', generation }) })
    listen('error', () => {
      console.warn('DJ Tracks: error del elemento de audio.', element.error)
      setError('No se pudo reproducir el audio. Comprueba el archivo y la API; vuelve a pulsar Reproducir.')
    })
    if (track) {
      element.src = track.urls.audio
      element.dataset.playbackVersion = String(generation)
      void play(generation)
    }
    return () => {
      active = false
      listeners.forEach(remove => remove())
      element.pause()
      delete element.dataset.playbackVersion
      element.removeAttribute('src')
      element.load()
    }
  }, [audio, dispatch, state.generation])

  useEffect(() => {
    if (!audio.current) return
    audio.current.volume = volume / 100
    audio.current.muted = muted
  }, [audio, volume, muted, state.generation])

  function changeVolume(value: number) {
    setVolume(value)
    setMuted(false)
    if (value > 0) lastAudibleVolume.current = value
  }
  function toggleMute() {
    if (muted || volume === 0) {
      setMuted(false)
      if (volume === 0) setVolume(lastAudibleVolume.current)
    } else setMuted(true)
  }
  function toggle() {
    const element = audio.current
    if (!element || !current) return
    const generation = state.generation
    if (element.paused) void element.play().catch(failure => {
      if (element.dataset.playbackVersion !== String(generation)) return
      console.warn('DJ Tracks: fallo al reanudar el audio.', failure)
      setError('No se pudo iniciar el audio. Comprueba el archivo y vuelve a intentarlo.')
    })
    else element.pause()
  }
  function seek(seconds: number) {
    if (audio.current && duration > 0) audio.current.currentTime = Math.min(duration, Math.max(0, seconds))
  }
  return { current, paused, elapsed, duration, error, statisticsError, volume, muted,
    changeVolume, toggleMute, toggle, seek }
}

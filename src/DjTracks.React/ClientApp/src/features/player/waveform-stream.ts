import { ApiError, checkResponse } from '@/lib/api'
import type { WaveformChunk } from '@/lib/contracts'

export async function readWaveform(url: string, signal: AbortSignal, append: (chunk: WaveformChunk) => void) {
  const response = await fetch(url, { signal })
  await checkResponse(response)
  if (!response.body) throw new ApiError('La API no devolvió datos de la onda.')
  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let pending = ''
  let complete = false
  function consume(line: string) {
    if (!line.trim()) return
    const chunk: WaveformChunk = JSON.parse(line)
    if (chunk.error) throw new ApiError(chunk.error)
    if (!Array.isArray(chunk.peaks) || !Number.isInteger(chunk.startIndex)
      || chunk.startIndex < 0 || !Number.isInteger(chunk.totalPeakCount) || chunk.totalPeakCount <= 0
      || chunk.startIndex + chunk.peaks.length > chunk.totalPeakCount
      || !Number.isFinite(chunk.durationSeconds) || chunk.durationSeconds <= 0
      || chunk.peaks.some(value => !Number.isFinite(value) || value < 0))
      throw new ApiError('La API devolvió un bloque de onda no válido.')
    append(chunk)
    complete = chunk.isComplete
  }
  try {
    while (!complete) {
      const { value, done } = await reader.read()
      pending += decoder.decode(value, { stream: !done })
      let end: number
      while (!complete && (end = pending.indexOf('\n')) >= 0) {
        const line = pending.slice(0, end)
        pending = pending.slice(end + 1)
        consume(line)
      }
      if (done) {
        if (!complete) consume(pending)
        break
      }
    }
    if (!complete) throw new ApiError('La generación de la onda terminó antes de enviar todos los datos.')
  } finally {
    await reader.cancel().catch(error => {
      if (!signal.aborted) console.warn('DJ Tracks: no se pudo cerrar el flujo de onda.', error)
    })
    reader.releaseLock()
  }
}

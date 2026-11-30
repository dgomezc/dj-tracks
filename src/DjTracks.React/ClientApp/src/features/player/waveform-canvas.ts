export interface WaveformData { peaks: number[]; loaded: number; duration: number }

export function drawWaveform(canvas: HTMLCanvasElement, audio: HTMLAudioElement, data: WaveformData) {
  const width = Math.max(1, Math.floor(canvas.clientWidth))
  const height = Math.max(1, Math.floor(canvas.clientHeight))
  const scale = window.devicePixelRatio || 1
  if (canvas.width !== width * scale || canvas.height !== height * scale) {
    canvas.width = width * scale
    canvas.height = height * scale
  }
  const context = canvas.getContext('2d')
  if (!context) throw new Error('El navegador no permite dibujar la forma de onda.')
  context.setTransform(scale, 0, 0, scale, 0, 0)
  context.clearRect(0, 0, width, height)
  if (!data.peaks.length) return
  const style = getComputedStyle(canvas)
  const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : data.duration
  const progress = duration > 0 ? audio.currentTime / duration : 0
  const barCount = Math.min(data.peaks.length, Math.max(1, Math.floor(width / 3)))
  const barWidth = width / barCount
  for (let index = 0; index < barCount; index++) {
    const start = index * data.peaks.length / barCount
    const end = (index + 1) * data.peaks.length / barCount
    if (end > data.loaded) break
    let energy = 0
    for (let sample = Math.floor(start); sample < Math.ceil(end); sample++) {
      const weight = Math.min(end, sample + 1) - Math.max(start, sample)
      energy += data.peaks[sample] * data.peaks[sample] * weight
    }
    const level = Math.min(1, Math.sqrt(energy / (end - start)))
    // Conserva la escala RMS y el realce fijo de la UI Blazor, sin normalización por pista.
    const displayLevel = level * (1 + 0.75 * (1 - level))
    const amplitude = Math.max(0.5, displayLevel * height * 0.88 / 2)
    const x = (index + 0.5) * barWidth
    context.strokeStyle = style.getPropertyValue(x / width <= progress ? '--primary' : '--muted-foreground').trim()
    context.lineWidth = Math.max(1, barWidth * 0.65)
    context.beginPath()
    context.moveTo(x, height / 2 - amplitude)
    context.lineTo(x, height / 2 + amplitude)
    context.stroke()
  }
  context.strokeStyle = style.getPropertyValue('--foreground').trim()
  context.lineWidth = 1.5
  context.beginPath()
  context.moveTo(progress * width, 0)
  context.lineTo(progress * width, height)
  context.stroke()
  canvas.setAttribute('aria-valuenow', String(Math.round(progress * 100)))
  canvas.setAttribute('aria-valuetext', `${Math.floor(audio.currentTime / 60)}:${String(Math.floor(audio.currentTime % 60)).padStart(2, '0')}`)
}

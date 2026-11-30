import { query } from './api'
import type { TrackFile, TrackReference } from './contracts'

export function referenceQuery(reference: TrackReference) {
  switch (reference.library) {
    case 'Tracks': return { library: reference.library, year: reference.year, style: reference.style, fileName: reference.fileName }
    case 'Sessions': return { library: reference.library, year: reference.year, session: reference.session, fileName: reference.fileName }
    case 'Remember': return { library: reference.library, category: reference.category, fileName: reference.fileName }
  }
}

export function trackUrls(reference: TrackReference) {
  const { library, ...segments } = referenceQuery(reference)
  const endpoint = `/api/streaming/${library.toLowerCase()}`
  return {
    audio: query(endpoint, segments),
    waveform: query(`${endpoint}/waveform`, segments),
    artwork: query(`${endpoint}/artwork`, segments),
    thumbnail: query(`/artwork/${library.toLowerCase()}`, segments),
    metadata: query('/api/library/metadata', { library, ...segments }),
    tracklist: library === 'Sessions' ? query('/api/library/sessions/tracklist', segments) : null,
    marks: library === 'Sessions' ? query('/api/library/sessions/marks', segments) : null,
  }
}

export function createTrack(reference: TrackReference, details: TrackFile) {
  const urls = trackUrls(reference)
  return { key: urls.audio, reference, details, urls }
}

export type PlayableTrack = ReturnType<typeof createTrack>
export const trackTitle = (track: PlayableTrack) => track.details.title?.trim() || track.details.fileName

export function trackLocation(reference: TrackReference): string {
  switch (reference.library) {
    case 'Tracks': return `${reference.year} · ${reference.style}`
    case 'Sessions': return `Sessions · ${reference.year} · ${reference.session}`
    case 'Remember': return `Remember · ${reference.category}`
  }
}

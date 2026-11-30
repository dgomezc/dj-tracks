export type Library = 'Tracks' | 'Sessions' | 'Remember'
export type RememberCategory = 'Cortas' | 'Largas'

export interface TrackFile {
  fileName: string
  title: string | null
  artists: string[]
  album: string | null
  durationSeconds: number | null
  warning: string | null
  year: string | null
  style: string | null
  metadataPending: boolean
}

export type TrackReference =
  | { library: 'Tracks'; year: string; style: string; fileName: string }
  | { library: 'Sessions'; year: string; session: string; fileName: string }
  | { library: 'Remember'; category: RememberCategory; fileName: string }

export type PlaylistReference = Exclude<TrackReference, { library: 'Sessions' }>

export interface TrackListing {
  year: string | null
  style: string | null
  folders: string[]
  tracks: TrackFile[]
}

export interface SessionListing {
  year: string | null
  session: string | null
  folders: string[]
  files: TrackFile[]
  tracklists: string[]
}

export interface RememberListing {
  category: RememberCategory
  files: TrackFile[]
}

export interface TrackFilterOptions { years: string[]; groups: string[] }
export interface TrackFilters { years: string[]; groups: string[]; substyles: string[] }
export interface AutomaticFilters { years: string[]; styles: string[]; includeRemember: boolean }
export interface AutomaticOptions { years: string[]; styles: string[] }
export interface PlaylistEntry { id: string; track: PlaylistReference }
export interface Playlist {
  id: string
  name: string
  entries: PlaylistEntry[]
  filters: AutomaticFilters | null
}
export interface PlaylistPlayback {
  tracks: { reference: PlaylistReference; details: TrackFile }[]
}
export interface SessionTracklist { fileName: string | null; content: string | null }
export interface SessionMark { line: string; seconds: number }
export interface WaveformChunk {
  startIndex: number
  peaks: number[]
  totalPeakCount: number
  durationSeconds: number
  isComplete: boolean
  error: string | null
}
export interface LibrarySummary { library: Library; audioFiles: number }
export interface PlaylistSummary { manualCount: number; automaticCount: number }
export interface HistoryEntry {
  eventId: string
  library: Library
  relativePath: string
  fileName: string
  title: string | null
  artist: string | null
  playedAtUtc: string
}
export interface PlaybackStatistics {
  totalPlays: number
  uniqueFiles: number
  fromUtc: string | null
  untilUtc: string
  mostPlayed: { latestPlay: HistoryEntry; playCount: number }[]
  recentPlays: HistoryEntry[]
}
export interface ConnectionStatus { appliedMigrations: string[]; pendingMigrations: string[] }

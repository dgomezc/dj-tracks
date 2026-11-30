import type { SessionMark, TrackFile } from '@/lib/contracts'
import type { PlayableTrack } from '@/lib/track-urls'

export interface PlayerState {
  queue: PlayableTrack[]
  order: string[]
  currentKey: string | null
  generation: number
  shuffle: boolean
  repeat: 'off' | 'all' | 'one'
  marks: SessionMark[]
}

export const initialPlayer: PlayerState = {
  queue: [], order: [], currentKey: null, generation: 0, shuffle: false, repeat: 'off', marks: [],
}

export type PlayerAction =
  | { type: 'play'; track: PlayableTrack }
  | { type: 'enqueue'; tracks: PlayableTrack[] }
  | { type: 'details'; key: string; details: TrackFile }
  | { type: 'metadataError'; key: string; warning: string }
  | { type: 'select' | 'remove'; key: string }
  | { type: 'clear' | 'repeat' }
  | { type: 'move'; direction: -1 | 1 }
  | { type: 'ended'; generation: number }
  | { type: 'shuffle'; seed: number }
  | { type: 'marks'; key: string; marks: SessionMark[] }

function select(state: PlayerState, key: string | null): PlayerState {
  return { ...state, currentKey: key, generation: state.generation + 1,
    marks: key === state.currentKey ? state.marks : [] }
}

export function canMove(state: PlayerState, direction: -1 | 1): boolean {
  if (!state.currentKey) return direction > 0 && state.order.length > 0
  const index = state.order.indexOf(state.currentKey) + direction
  return (index >= 0 && index < state.order.length) || (state.repeat === 'all' && state.order.length > 0)
}

function move(state: PlayerState, direction: -1 | 1): PlayerState {
  if (!canMove(state, direction)) return state
  const index = state.currentKey ? state.order.indexOf(state.currentKey) + direction : 0
  return select(state, state.order[(index + state.order.length) % state.order.length])
}

export function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case 'enqueue': {
      const known = new Set(state.order)
      const added = action.tracks.filter(track => {
        if (known.has(track.key)) return false
        known.add(track.key)
        return true
      })
      return added.length ? { ...state, queue: [...state.queue, ...added], order: [...state.order, ...added.map(t => t.key)] } : state
    }
    case 'play': {
      const next = playerReducer(state, { type: 'enqueue', tracks: [action.track] })
      return select(next, action.track.key)
    }
    case 'select':
      return state.order.includes(action.key) ? select(state, action.key) : state
    case 'details':
      return { ...state, queue: state.queue.map(track => track.key === action.key && track.details.metadataPending
        ? { ...track, details: action.details } : track) }
    case 'metadataError':
      return { ...state, queue: state.queue.map(track => track.key === action.key && track.details.metadataPending
        ? { ...track, details: { ...track.details, metadataPending: false, warning: action.warning } } : track) }
    case 'remove': {
      const index = state.order.indexOf(action.key)
      const next = { ...state, queue: state.queue.filter(t => t.key !== action.key),
        order: state.order.filter(key => key !== action.key) }
      return state.currentKey === action.key
        ? select(next, next.order[Math.min(index, next.order.length - 1)] ?? null) : next
    }
    case 'clear':
      return { ...state, queue: [], order: [], currentKey: null, marks: [], generation: state.generation + 1 }
    case 'move': return move(state, action.direction)
    case 'ended':
      if (action.generation !== state.generation || !state.currentKey) return state
      return state.repeat === 'one' ? select(state, state.currentKey) : move(state, 1)
    case 'repeat':
      return { ...state, repeat: state.repeat === 'off' ? 'all' : state.repeat === 'all' ? 'one' : 'off' }
    case 'shuffle': {
      const order = state.queue.map(track => track.key)
      let seed = action.seed
      if (!state.shuffle) {
        for (let i = order.length - 1; i > 0; i--) {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
          const j = Math.floor(seed / 4294967296 * (i + 1))
          ;[order[i], order[j]] = [order[j], order[i]]
        }
        if (state.currentKey) {
          order.splice(order.indexOf(state.currentKey), 1)
          order.unshift(state.currentKey)
        }
      }
      return { ...state, shuffle: !state.shuffle, order }
    }
    case 'marks':
      return action.key === state.currentKey ? { ...state, marks: action.marks } : state
  }
}

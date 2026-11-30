import { ListMusic, ListPlus, Play } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Thumbnail } from '@/components/artwork'
import { IconButton } from '@/components/icon-button'
import { errorMessage, isCancelled, request } from '@/lib/api'
import type { Library, RememberCategory, TrackFile, TrackReference } from '@/lib/contracts'
import { display, time } from '@/lib/format'
import { createTrack } from '@/lib/track-urls'
import { usePlayer } from '../player/player-context'
import { usePlaylists } from '../playlists/playlist-context'

export function LibraryTable({ files, library, year, folder, category, showFolders = false, emptyMessage }:
  { files: TrackFile[]; library: Library; year?: string; folder?: string; category?: RememberCategory;
    showFolders?: boolean; emptyMessage: string }) {
  const { dispatch } = usePlayer()
  const { openDialog } = usePlaylists()
  const initialRows = useMemo(() => files.map(file => {
    let reference: TrackReference
    if (library === 'Remember' && category) reference = { library, category, fileName: file.fileName }
    else if (library === 'Sessions' && year && folder)
      reference = { library, year, session: folder, fileName: file.fileName }
    else if (library === 'Tracks' && (file.year || year) && (file.style || folder))
      reference = { library, year: (file.year || year)!, style: (file.style || folder)!, fileName: file.fileName }
    else throw new Error('El listado no contiene los identificadores necesarios para reproducir el archivo.')
    return createTrack(reference, file)
  }), [files, library, year, folder, category])
  const [rows, setRows] = useState(initialRows)

  useEffect(() => {
    const controller = new AbortController()
    setRows(initialRows)
    async function loadMetadata() {
      const pending = initialRows.filter(row => row.details.metadataPending)
      for (let index = 0; index < pending.length; index += 4) {
        if (controller.signal.aborted) return
        const batch = await Promise.all(pending.slice(index, index + 4).map(async track => {
          try {
            const details = await request<TrackFile>(track.urls.metadata, { signal: controller.signal })
            return { ...track, details }
          } catch (error) {
            if (isCancelled(error)) throw error
            return { ...track, details: { ...track.details, metadataPending: false, warning: errorMessage(error) } }
          }
        }))
        if (controller.signal.aborted) return
        const updates = new Map(batch.map(track => [track.key, track]))
        setRows(current => current.map(track => updates.get(track.key) ?? track))
        for (const track of batch) dispatch({ type: 'details', key: track.key, details: track.details })
      }
    }
    void loadMetadata().catch(error => {
      if (!isCancelled(error)) console.error('DJ Tracks: fallo inesperado al completar los metadatos.', error)
    })
    return () => controller.abort()
  }, [initialRows, dispatch])

  const text = (details: TrackFile, value: string | null) => details.metadataPending ? 'Cargando…' : display(value)
  return <div className="overflow-x-auto rounded-md border">
    <table className="w-full text-sm" aria-label={`Archivos de ${library}`}>
      <thead><tr><th>Carátula</th>{showFolders && <><th>Año</th><th>Estilo</th></>}
        <th>Fichero</th><th>Título</th><th>Artista</th><th>Álbum</th><th>Duración</th><th>Reproducción / cola</th>
      </tr></thead>
      <tbody>{rows.map(track => <tr key={track.key}>
        <td><Thumbnail key={track.urls.thumbnail} url={track.urls.thumbnail} title={track.details.fileName} /></td>
        {showFolders && <><td>{track.details.year}</td><td>{track.details.style}</td></>}
        <td className="min-w-40 break-words"><span>{track.details.fileName}</span>
          {track.details.warning && <p className="mt-1 text-xs text-destructive" role="status">{track.details.warning}</p>}
        </td>
        <td>{text(track.details, track.details.title)}</td>
        <td>{text(track.details, track.details.artists.join(', '))}</td>
        <td>{text(track.details, track.details.album)}</td>
        <td className="whitespace-nowrap">{track.details.metadataPending ? 'Cargando…'
          : track.details.durationSeconds === null ? 'Sin datos' : time(track.details.durationSeconds)}</td>
        <td><div className="flex gap-1">
          <IconButton label={`Reproducir ${track.details.fileName}`} icon={Play} variant="default"
            onClick={() => dispatch({ type: 'play', track })} />
          <IconButton label={`Añadir a la cola ${track.details.fileName}`} icon={ListPlus}
            onClick={() => dispatch({ type: 'enqueue', tracks: [track] })} />
          {track.reference.library !== 'Sessions' && <IconButton label={`Añadir a playlist ${track.details.fileName}`}
            icon={ListMusic} onClick={() => {
              if (track.reference.library !== 'Sessions') openDialog({ kind: 'add', track: track.reference })
            }} />}
        </div></td>
      </tr>)}
      {!rows.length && <tr><td colSpan={showFolders ? 10 : 8}>{emptyMessage}</td></tr>}
      </tbody>
    </table>
  </div>
}

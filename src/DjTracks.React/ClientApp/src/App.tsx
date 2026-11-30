import { ListMusic, Moon, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { IconButton } from './components/icon-button'
import { DashboardPage } from './features/dashboard/dashboard-page'
import { TracksPage } from './features/library/tracks-page'
import { SessionsPage } from './features/library/sessions-page'
import { RememberPage } from './features/library/remember-page'
import { BottomPlayer } from './features/player/bottom-player'
import { NowPlaying } from './features/player/now-playing'
import { PlaybackQueue } from './features/player/playback-queue'
import { PlaylistCatalog } from './features/playlists/playlist-catalog'
import { PlaylistsPage } from './features/playlists/playlists-page'
import { useTheme } from './features/settings/theme-context'
import { SettingsPage } from './features/settings/settings-page'
import { AboutPage } from './features/settings/about-page'

export default function App() {
  const [queueOpen, setQueueOpen] = useState(false)
  const { changeMode } = useTheme()
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const links = [['/', 'Inicio'], ['/tracks', 'Tracks'], ['/sessions', 'Sessions'], ['/remember', 'Remember'],
    ['/playlists', 'Playlists'], ['/settings', 'Configuración'], ['/acerca', 'Acerca de']]
  useEffect(() => {
    const title = pathname.startsWith('/playlists/') ? 'Playlist' :
      ({ '/': 'Inicio', '/tracks': 'Tracks', '/sessions': 'Sessions', '/remember': 'Remember',
        '/playlists': 'Playlists', '/settings': 'Configuración', '/acerca': 'Acerca de' }[pathname] ?? 'No encontrado')
    document.title = `${title} - DJ Tracks`
    main.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])
  return <>
    <a href="#main-content" className="skip-link">Saltar al contenido</a>
    <header className="app-header">
      <Link to="/" className="text-xl font-bold whitespace-nowrap">DJ Tracks</Link>
      <nav aria-label="Navegación principal" className="flex flex-1 flex-wrap gap-1">
        {links.map(([href, label]) => <NavLink key={href} to={href} end={href === '/'}
          className={({ isActive }) => `rounded-md px-3 py-2 text-sm hover:bg-accent ${isActive ? 'bg-accent font-semibold text-accent-foreground' : 'text-muted-foreground'}`}>{label}</NavLink>)}
      </nav>
      <div className="flex gap-1">
        <IconButton icon={Sun} label="Activar modo claro" onClick={() => changeMode('light')} />
        <IconButton icon={Moon} label="Activar modo oscuro" onClick={() => changeMode('dark')} />
        <IconButton icon={ListMusic} label="Ver cola de reproducción" aria-expanded={queueOpen} onClick={() => setQueueOpen(true)} />
      </div>
    </header>
    <div className="app-body">
      <aside className="playlist-sidebar"><PlaylistCatalog sidebar /></aside>
      <main id="main-content" ref={main} tabIndex={-1} className="min-w-0 flex-1 p-4 outline-none md:p-6">
        <NowPlaying />
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/tracks" element={<TracksPage />} />
          <Route path="/sessions" element={<SessionsPage />} />
          <Route path="/remember" element={<RememberPage />} />
          <Route path="/playlists" element={<PlaylistsPage />} />
          <Route path="/playlists/:id" element={<PlaylistsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/acerca" element={<AboutPage />} />
          <Route path="*" element={<><h1>Página no encontrada</h1><Link className="text-primary underline" to="/">Volver a Inicio</Link></>} />
        </Routes>
      </main>
    </div>
    <BottomPlayer queueOpen={queueOpen} toggleQueue={() => setQueueOpen(value => !value)} />
    <PlaybackQueue open={queueOpen} onOpenChange={setQueueOpen} />
  </>
}

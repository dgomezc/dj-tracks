import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './theme-init'
import '../../../DjTracks.UI/wwwroot/theme.css'
import './index.css'
import App from './App'
import { ErrorBoundary } from './components/error-boundary'
import { TooltipProvider } from './components/ui/tooltip'
import { PlayerProvider } from './features/player/player-provider'
import { PlaylistsProvider } from './features/playlists/playlists-provider'
import { ThemeProvider } from './features/settings/theme-provider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary><BrowserRouter><ThemeProvider><TooltipProvider>
      <PlayerProvider><PlaylistsProvider><App /></PlaylistsProvider></PlayerProvider>
    </TooltipProvider></ThemeProvider></BrowserRouter></ErrorBoundary>
  </StrictMode>,
)

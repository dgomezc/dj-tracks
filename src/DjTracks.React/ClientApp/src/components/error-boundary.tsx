import { Component, type ErrorInfo, type ReactNode } from 'react'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('DJ Tracks: error de interfaz.', error, info) }
  render() {
    if (this.state.failed) return <main className="mx-auto max-w-xl space-y-4 p-6" role="alert">
      <h1>No se pudo mostrar la interfaz</h1>
      <p>Recarga la página para volver a intentarlo. La cola de esta pestaña se perderá; tus archivos y playlists se conservan.</p>
      <button className="rounded border px-4 py-2" onClick={() => location.reload()}>Recargar página</button>
    </main>
    return this.props.children
  }
}

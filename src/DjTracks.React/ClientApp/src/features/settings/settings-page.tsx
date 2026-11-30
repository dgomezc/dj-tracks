import { useState } from 'react'
import { Alert, Busy, PageHeading } from '@/components/feedback'
import { Button } from '@/components/ui/button'
import type { ConnectionStatus } from '@/lib/contracts'
import { useResource } from '@/lib/use-resource'
import { useTheme } from './theme-context'
import { isMode, isTheme, themes } from './themes'

export function SettingsPage() {
  const { theme, mode, error, changeTheme, changeMode } = useTheme()
  const [revision, setRevision] = useState(0)
  const connection = useResource<ConnectionStatus>(revision > 0 ? '/api/stats/connection' : null, revision)
  return <>
    <PageHeading title="Configuración">Aspecto y comprobación de la base de datos de estadísticas.</PageHeading>
    <section className="mb-6 max-w-xl space-y-4 rounded-lg border bg-card p-5">
      <h2>Aspecto</h2>
      <label className="grid gap-2 text-sm">Tema
        <select value={theme} onChange={event => { if (isTheme(event.target.value)) changeTheme(event.target.value) }}>
          {themes.map(option => <option key={option.id} value={option.id}>{option.name}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm">Modo de color
        <select value={mode} onChange={event => { if (isMode(event.target.value)) changeMode(event.target.value) }}>
          <option value="light">Claro</option><option value="dark">Oscuro</option><option value="system">Sistema</option>
        </select>
      </label>
      <p className="text-sm text-muted-foreground">Tema guardado en cookie y modo en este navegador, con las mismas claves que Blazor.
        No cambia los archivos de música ni la configuración de la API.</p>
      {error && <Alert warning>{error}</Alert>}
    </section>
    <section className="max-w-xl space-y-4 rounded-lg border bg-card p-5">
      <h2>PostgreSQL</h2><p className="text-sm text-muted-foreground">La base de datos solo se usa para estadísticas. Su conexión se configura en la API con user-secrets o variables de entorno.</p>
      <Button disabled={connection.loading} onClick={() => setRevision(value => value + 1)}>Probar conexión</Button>
      {connection.loading && <Busy>Comprobando conexión…</Busy>}
      {connection.error && <Alert>{connection.error}</Alert>}
      {connection.data && <div role="status" className="space-y-2 text-sm">
        <p>Conexión correcta.</p>
        <h3 className="font-semibold">Migraciones aplicadas ({connection.data.appliedMigrations.length})</h3>
        <ul>{connection.data.appliedMigrations.map(item => <li key={item} className="break-all">{item}</li>)}</ul>
        <h3 className="font-semibold">Migraciones pendientes ({connection.data.pendingMigrations.length})</h3>
        <ul>{connection.data.pendingMigrations.map(item => <li key={item} className="break-all">{item}</li>)}</ul>
        {!connection.data.pendingMigrations.length && <p>No hay migraciones pendientes.</p>}
      </div>}
    </section>
  </>
}

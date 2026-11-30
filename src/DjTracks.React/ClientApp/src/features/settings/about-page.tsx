import { Alert, Busy, PageHeading } from '@/components/feedback'
import { useResource } from '@/lib/use-resource'

type ReleaseInfo = { version: string; revision: string | null; pr: number | null; resumen: string }

export function AboutPage() {
  const info = useResource<ReleaseInfo>('/release-info')
  return <>
    <PageHeading title="Acerca de / Novedades" />
    {info.loading && <Busy />}
    {info.error && <Alert>{info.error}</Alert>}
    {info.data && <section className="space-y-3 rounded-lg border bg-card p-5">
      <p>Versión: {info.data.version}</p>
      {info.data.revision && <p>Revisión: <code className="break-all">{info.data.revision}</code></p>}
      {info.data.pr !== null && <p>Pull request: #{info.data.pr}</p>}
      <h2>Resumen de cambios</h2>
      <p className="whitespace-pre-wrap">{info.data.resumen}</p>
    </section>}
  </>
}

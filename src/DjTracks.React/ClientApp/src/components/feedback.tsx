import { LoaderCircle } from 'lucide-react'
import type { ReactNode } from 'react'

export function Alert({ children, warning = false }: { children: ReactNode; warning?: boolean }) {
  return <div role={warning ? 'status' : 'alert'}
    className="rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm">
    {children}
  </div>
}

export function Busy({ children = 'Cargando…' }: { children?: ReactNode }) {
  return <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
    <LoaderCircle aria-hidden className="size-4 animate-spin" />{children}
  </p>
}

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return <header className="mb-5 space-y-2"><h1>{title}</h1>
    {children && <p className="text-sm text-muted-foreground">{children}</p>}
  </header>
}

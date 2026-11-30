interface ProblemDetails {
  title?: string
  detail?: string
  errors?: Record<string, string[]>
}

export class ApiError extends Error {
  readonly fieldErrors: Record<string, string[]>
  constructor(message: string, fieldErrors: Record<string, string[]> = {}) {
    super(message)
    this.name = 'ApiError'
    this.fieldErrors = fieldErrors
  }
}

export function errorMessage(error: unknown): string {
  console.error('DJ Tracks:', error)
  return error instanceof ApiError ? error.message
    : 'No se pudo completar la operación. Comprueba la API y vuelve a intentarlo.'
}

export function isCancelled(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

export async function checkResponse(response: Response): Promise<void> {
  if (response.ok) return
  const body: unknown = await response.json().catch(() => null)
  if (body && typeof body === 'object') {
    const problem = body as ProblemDetails
    const messages = problem.errors ? Object.values(problem.errors).flat().join(' ') : ''
    throw new ApiError(messages || problem.detail || problem.title || `La API devolvió un error (${response.status}).`, problem.errors)
  }
  throw new ApiError(`La API devolvió un error (${response.status}).`)
}

export async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, options)
  await checkResponse(response)
  const data: T | null = await response.json()
  if (data === null) throw new ApiError('La API devolvió una respuesta vacía.')
  return data
}

export function send<T>(url: string, method: 'POST' | 'PUT' | 'DELETE', body?: unknown): Promise<T> {
  return request<T>(url, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

export function query(path: string, values: Record<string, string | boolean | string[] | null | undefined>): string {
  const params = new URLSearchParams()
  for (const [name, value] of Object.entries(values)) {
    if (value === undefined || value === null) continue
    for (const item of Array.isArray(value) ? value : [String(value)]) params.append(name, item)
  }
  return `${path}${params.size ? `?${params}` : ''}`
}

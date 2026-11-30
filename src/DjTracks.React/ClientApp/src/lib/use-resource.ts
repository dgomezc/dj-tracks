import { useEffect, useState } from 'react'
import { errorMessage, isCancelled, request } from './api'

export function useResource<T>(url: string | null, revision = 0) {
  const [result, setResult] = useState<{ url: string | null; revision: number; data: T | null; error: string | null; loading: boolean }>({
    url, revision, data: null, error: null, loading: url !== null,
  })
  useEffect(() => {
    const controller = new AbortController()
    setResult({ url, revision, data: null, error: null, loading: url !== null })
    if (url) {
      request<T>(url, { signal: controller.signal }).then(data => {
        if (!controller.signal.aborted) setResult({ url, revision, data, error: null, loading: false })
      }).catch(error => {
        if (!isCancelled(error) && !controller.signal.aborted)
          setResult({ url, revision, data: null, error: errorMessage(error), loading: false })
      })
    }
    return () => controller.abort()
  }, [url, revision])
  return result.url === url && result.revision === revision
    ? result : { data: null, error: null, loading: url !== null }
}

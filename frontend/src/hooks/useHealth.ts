import { useEffect, useState } from 'react'

import { api } from '@/lib/api'

type HealthState = 'checking' | 'up' | 'down'

/**
 * Polls the backend health endpoint once on mount. Useful as a smoke
 * test that the frontend can reach the API.
 */
export function useHealth() {
  const [status, setStatus] = useState<HealthState>('checking')

  useEffect(() => {
    let active = true

    api
      .get<{ status: string }>('/api/health')
      .then((res) => {
        if (active) setStatus(res.data.status === 'UP' ? 'up' : 'down')
      })
      .catch(() => {
        if (active) setStatus('down')
      })

    return () => {
      active = false
    }
  }, [])

  return status
}

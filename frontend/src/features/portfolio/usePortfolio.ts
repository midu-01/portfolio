import { useCallback, useEffect, useState } from 'react'

import type { Portfolio } from '@/types/portfolio'
import { getPortfolio } from '@/features/portfolio/api'

type Status = 'loading' | 'success' | 'error'

interface PortfolioState {
  status: Status
  data: Portfolio | null
  /** Re-runs the fetch; used by the error state's "Try again" button. */
  reload: () => void
}

/**
 * Fetches the aggregated public portfolio once on mount and exposes a
 * loading/success/error status plus a `reload` for the error UI. This single
 * fetch powers the entire public site — no section fetches its own data.
 */
export function usePortfolio(): PortfolioState {
  const [status, setStatus] = useState<Status>('loading')
  const [data, setData] = useState<Portfolio | null>(null)
  const [attempt, setAttempt] = useState(0)

  const reload = useCallback(() => {
    setStatus('loading')
    setAttempt((n) => n + 1)
  }, [])

  useEffect(() => {
    let active = true

    getPortfolio()
      .then((portfolio) => {
        if (!active) return
        setData(portfolio)
        setStatus('success')
      })
      .catch(() => {
        if (!active) return
        setStatus('error')
      })

    return () => {
      active = false
    }
  }, [attempt])

  return { status, data, reload }
}

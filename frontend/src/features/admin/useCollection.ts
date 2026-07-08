import { useCallback, useEffect, useState } from 'react'

import { AdminApiError, type CrudApi } from '@/features/admin/api'

type Status = 'loading' | 'success' | 'error'

interface CollectionState<T> {
  status: Status
  items: T[]
  error: string | null
}

/**
 * Loads a collection through its {@link CrudApi} and exposes a `reload`. The
 * admin screens refetch after every mutation, so the list always reflects the
 * server (no optimistic drift, and reorder/order fields stay authoritative).
 */
export function useCollection<T extends { id: string }>(crud: CrudApi<T>) {
  const [state, setState] = useState<CollectionState<T>>({
    status: 'loading',
    items: [],
    error: null,
  })

  const reload = useCallback(async () => {
    setState((prev) => ({ ...prev, status: 'loading', error: null }))
    try {
      const items = await crud.list()
      setState({ status: 'success', items, error: null })
    } catch (err) {
      setState({
        status: 'error',
        items: [],
        error:
          err instanceof AdminApiError
            ? err.message
            : 'Could not load this collection.',
      })
    }
  }, [crud])

  useEffect(() => {
    void reload()
  }, [reload])

  return { ...state, reload }
}

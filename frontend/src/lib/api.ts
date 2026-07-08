import axios from 'axios'

import { getToken } from '@/lib/auth-token'

/** Resolved backend base URL. Exported so non-axios consumers (e.g. a direct
 *  download link) can build absolute URLs against the same origin. */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'

const baseURL = API_BASE_URL

/**
 * Shared axios instance. All feature/data modules should import this
 * rather than calling axios directly, so base URL, interceptors, and
 * auth headers live in one place.
 */
export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach the admin bearer token (if present) to every request. Public
// endpoints ignore it; admin endpoints require it.
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

/**
 * Called when an authenticated request comes back 401 (an expired/revoked
 * token). The AuthProvider registers a handler here to clear the session and
 * redirect to the login screen. Registered lazily so this module stays free of
 * React/router imports.
 */
type UnauthorizedHandler = () => void
let onUnauthorized: UnauthorizedHandler | null = null

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null) {
  onUnauthorized = handler
}

// On a 401 from any non-auth endpoint, treat the session as dead. The auth
// endpoints (`/api/auth/login`, `/api/auth/me`) handle their own 401s — a bad
// login or a hydration probe shouldn't trigger a global redirect.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const url: string = error.config?.url ?? ''
    if (status === 401 && !url.includes('/api/auth/')) {
      onUnauthorized?.()
    }
    return Promise.reject(error)
  }
)

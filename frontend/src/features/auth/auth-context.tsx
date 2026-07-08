import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useNavigate } from 'react-router-dom'

import { setUnauthorizedHandler } from '@/lib/api'
import { clearToken, getToken, setToken } from '@/lib/auth-token'
import { AuthError, fetchMe, login as loginRequest, type AuthUser } from './api'

/**
 * `loading`  — hydrating a stored token via `/api/auth/me` (initial mount).
 * `authenticated` / `unauthenticated` — resolved session state.
 */
type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

interface AuthContextValue {
  status: AuthStatus
  user: AuthUser | null
  /** POSTs credentials, persists the token, and loads the identity. Throws {@link AuthError} on failure. */
  login: (username: string, password: string) => Promise<void>
  /** Clears the token + session and returns to the login screen. */
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

/**
 * Owns the admin session: the JWT (persisted in localStorage via
 * `@/lib/auth-token`) and the resolved `AuthUser`. On mount it hydrates any
 * stored token by calling `/api/auth/me`; it also registers a global 401
 * handler so an expired token mid-session drops the user back to login.
 *
 * Must render inside a Router (it uses `useNavigate`) and above the routes.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const [user, setUser] = useState<AuthUser | null>(null)
  const [status, setStatus] = useState<AuthStatus>(() =>
    getToken() ? 'loading' : 'unauthenticated'
  )

  // Clears local session state without issuing a request. Shared by explicit
  // logout and the global 401 handler.
  const resetSession = useCallback(() => {
    clearToken()
    setUser(null)
    setStatus('unauthenticated')
  }, [])

  const logout = useCallback(() => {
    resetSession()
    navigate('/admin/login', { replace: true })
  }, [navigate, resetSession])

  const login = useCallback(async (username: string, password: string) => {
    const { token } = await loginRequest({ username, password })
    setToken(token)
    try {
      const me = await fetchMe()
      setUser(me)
      setStatus('authenticated')
    } catch (err) {
      // Token was issued but the identity probe failed — don't leave a
      // half-open session behind.
      clearToken()
      throw err instanceof AuthError
        ? err
        : new AuthError('Could not verify the session. Please try again.')
    }
  }, [])

  // Register the 401 handler for expired/revoked tokens on live requests. Keep
  // it in a ref-stable callback so we only register once.
  const logoutRef = useRef(logout)
  logoutRef.current = logout
  useEffect(() => {
    setUnauthorizedHandler(() => logoutRef.current())
    return () => setUnauthorizedHandler(null)
  }, [])

  // Hydrate a stored token once on mount.
  useEffect(() => {
    if (!getToken()) return

    let active = true
    fetchMe()
      .then((me) => {
        if (!active) return
        setUser(me)
        setStatus('authenticated')
      })
      .catch(() => {
        if (!active) return
        // Bad/expired stored token — drop it silently.
        clearToken()
        setUser(null)
        setStatus('unauthenticated')
      })

    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AuthContext.Provider value={{ status, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

const TOKEN_KEY = 'auth_token'

/**
 * Single source of truth for the admin bearer token. The axios instance reads
 * it via a request interceptor; the login flow will write it here later.
 */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

import { isAxiosError } from 'axios'

import { api } from '@/lib/api'

/** Credentials POSTed to `/api/auth/login`. */
export interface LoginRequest {
  username: string
  password: string
}

/** Successful login body (mirrors backend `AuthController` login response). */
export interface LoginResponse {
  token: string
  expiresAt: string
  username: string
}

/** The authenticated admin, as returned by `GET /api/auth/me`. */
export interface AuthUser {
  username: string
  role: string
}

/** A login/auth failure. `status` carries the HTTP code when there was one. */
export class AuthError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'AuthError'
    this.status = status
  }
}

/**
 * Exchanges username/password for a JWT. Resolves with the token payload on
 * success; throws an {@link AuthError} (status 401 on bad credentials) otherwise.
 */
export async function login(payload: LoginRequest): Promise<LoginResponse> {
  try {
    const { data } = await api.post<LoginResponse>('/api/auth/login', payload)
    return data
  } catch (err) {
    if (isAxiosError(err) && err.response) {
      const status = err.response.status
      throw new AuthError(
        status === 401
          ? 'Invalid username or password.'
          : 'Something went wrong. Please try again.',
        status
      )
    }
    throw new AuthError('Could not reach the server. Please try again.')
  }
}

/**
 * Verifies the current token by loading the admin identity. The request
 * interceptor attaches the bearer token; a 401 here means the token is
 * missing/expired/invalid.
 */
export async function fetchMe(): Promise<AuthUser> {
  const { data } = await api.get<AuthUser>('/api/auth/me')
  return data
}

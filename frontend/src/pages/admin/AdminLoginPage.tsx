import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, Lock } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ThemeToggle } from '@/components/theme-toggle'
import { AuthError } from '@/features/auth/api'
import { useAuth } from '@/features/auth/auth-context'

interface LocationState {
  from?: { pathname: string }
}

/**
 * Admin sign-in. POSTs to `/api/auth/login` via the auth context, shows an
 * inline error on bad credentials, and redirects to the intended admin route
 * (or the dashboard) on success. Already-authenticated visitors skip straight
 * through.
 */
export function AdminLoginPage() {
  const { status, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo =
    (location.state as LocationState | null)?.from?.pathname ?? '/admin'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Don't show the form to an already-signed-in admin.
  if (status === 'authenticated') {
    return <Navigate to={redirectTo} replace />
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)

    if (!username.trim() || !password) {
      setError('Please enter your username and password.')
      return
    }

    setSubmitting(true)
    try {
      await login(username.trim(), password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(
        err instanceof AuthError
          ? err.message
          : 'Something went wrong. Please try again.'
      )
      setSubmitting(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <Card className="w-full max-w-sm">
        <CardHeader className="items-center gap-3 text-center">
          <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
            <Lock className="size-5" aria-hidden />
          </div>
          <Badge variant="eyebrow">Admin</Badge>
          <CardTitle className="text-xl">Sign in</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
            {error ? (
              <div
                role="alert"
                className="border-destructive/30 bg-destructive/10 text-destructive rounded-md border px-3 py-2 text-sm"
              >
                {error}
              </div>
            ) : null}

            <div className="flex flex-col gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                autoComplete="username"
                autoFocus
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={submitting}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting}
              />
            </div>

            <Button type="submit" disabled={submitting} className="mt-1 w-full">
              {submitting ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden /> Signing in…
                </>
              ) : (
                'Sign in'
              )}
            </Button>

            <Button variant="ghost" size="sm" asChild className="w-full">
              <Link to="/">
                <ArrowLeft /> Back to site
              </Link>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

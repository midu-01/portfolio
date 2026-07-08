import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Inbox } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ADMIN_NAV } from '@/components/layouts/admin-layout'
import { listMessages } from '@/features/admin/api'
import { getPortfolio } from '@/features/portfolio/api'
import { useAuth } from '@/features/auth/auth-context'

interface Counts {
  projects: number
  experiences: number
  skills: number
  achievements: number
  unread: number
}

type Status = 'loading' | 'success' | 'error'

/**
 * Admin dashboard (index route). Shows at-a-glance counts pulled from the public
 * portfolio payload plus the unread-message count, then quick links into every
 * section. Rendered inside {@link AdminLayout} behind the auth guard.
 */
export function AdminPage() {
  const { user } = useAuth()
  const [counts, setCounts] = useState<Counts | null>(null)
  const [status, setStatus] = useState<Status>('loading')

  const load = useCallback(() => {
    let active = true
    setStatus('loading')
    Promise.all([getPortfolio(), listMessages().catch(() => [])])
      .then(([portfolio, messages]) => {
        if (!active) return
        setCounts({
          projects: portfolio.projects.length,
          experiences: portfolio.experiences.length,
          skills: portfolio.skillCategories.length,
          achievements: portfolio.achievements.length,
          unread: messages.filter((m) => !m.read).length,
        })
        setStatus('success')
      })
      .catch(() => {
        if (!active) return
        setCounts(null)
        setStatus('error')
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => load(), [load])

  const stats: { label: string; value: number | null; to: string }[] = [
    { label: 'Projects', value: counts?.projects ?? null, to: 'projects' },
    {
      label: 'Experiences',
      value: counts?.experiences ?? null,
      to: 'experience',
    },
    { label: 'Skill groups', value: counts?.skills ?? null, to: 'skills' },
    { label: 'Unread messages', value: counts?.unread ?? null, to: 'messages' },
  ]

  const sections = ADMIN_NAV.filter((item) => item.segment !== '')

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="flex flex-col gap-2">
        <Badge variant="eyebrow">Dashboard</Badge>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back{user ? `, ${user.username}` : ''}
        </h1>
        <p className="text-muted-foreground max-w-xl">
          Manage every section of your portfolio from here.
        </p>
      </div>

      {/* Quick counts */}
      {status === 'error' ? (
        <Card className="mt-8 flex flex-col items-center gap-4 py-12 text-center">
          <p className="text-muted-foreground text-sm">
            Couldn't load your dashboard stats.
          </p>
          <Button variant="outline" onClick={load}>
            Try again
          </Button>
        </Card>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              to={stat.to}
              className="group rounded-2xl outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px]"
            >
              <Card className="gap-2 py-5 transition-colors group-hover:border-primary/40 group-focus-visible:border-primary/40">
                <CardContent className="flex flex-col gap-1">
                  <span className="text-muted-foreground font-mono text-xs uppercase tracking-widest">
                    {stat.label}
                  </span>
                  {status === 'loading' ? (
                    <Skeleton className="mt-1 h-8 w-12" />
                  ) : (
                    <span className="text-3xl font-semibold tabular-nums">
                      {stat.value ?? '—'}
                    </span>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {/* Unread banner shortcut */}
      {counts && counts.unread > 0 ? (
        <Card className="mt-4 flex-col items-start gap-4 px-5 py-4 sm:flex-row sm:items-center">
          <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
            <Inbox className="size-5" aria-hidden />
          </div>
          <div className="flex-1">
            <p className="font-medium">
              You have {counts.unread} unread message
              {counts.unread === 1 ? '' : 's'}.
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link to="messages">
              Open inbox <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Card>
      ) : null}

      {/* Section shortcuts */}
      <h2 className="mt-10 text-sm font-medium tracking-tight">Sections</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map(({ segment, label, icon: Icon }) => (
          <Link
            key={segment}
            to={segment}
            className="group rounded-2xl outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px]"
          >
            <Card className="flex-row items-center gap-3 py-4 transition-colors group-hover:border-primary/40 group-focus-visible:border-primary/40">
              <CardHeader className="flex-1 flex-row items-center gap-3">
                <div className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-lg">
                  <Icon className="size-[1.05rem]" aria-hidden />
                </div>
                <CardTitle className="text-base">{label}</CardTitle>
              </CardHeader>
              <ArrowRight className="text-muted-foreground mr-5 size-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

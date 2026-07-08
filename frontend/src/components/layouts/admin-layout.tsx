import { useEffect, useState, type ComponentType } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  Briefcase,
  Code,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Trophy,
  User,
  X,
} from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { useAuth } from '@/features/auth/auth-context'

type IconType = ComponentType<{ className?: string }>

interface AdminNavItem {
  /** Path segment relative to `/admin` (`''` is the dashboard index). */
  segment: string
  label: string
  icon: IconType
}

/**
 * Sidebar / route source of truth. The dashboard is the index (`segment: ''`);
 * every other entry is a CRUD screen mounted under `/admin/<segment>`. App.tsx
 * generates the placeholder routes from the same list.
 */
export const ADMIN_NAV: AdminNavItem[] = [
  { segment: '', label: 'Dashboard', icon: LayoutDashboard },
  { segment: 'profile', label: 'Profile', icon: User },
  { segment: 'experience', label: 'Experience', icon: Briefcase },
  { segment: 'projects', label: 'Projects', icon: FolderGit2 },
  { segment: 'skills', label: 'Skills', icon: Code },
  { segment: 'competitive', label: 'Competitive', icon: Trophy },
  { segment: 'achievements', label: 'Achievements', icon: Award },
  { segment: 'education', label: 'Education', icon: GraduationCap },
  { segment: 'research', label: 'Research', icon: FlaskConical },
  { segment: 'messages', label: 'Messages', icon: Inbox },
]

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-1 flex-col gap-1">
      {ADMIN_NAV.map(({ segment, label, icon: Icon }) => (
        <NavLink
          key={segment || 'dashboard'}
          to={segment ? segment : '.'}
          end={segment === ''}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )
          }
        >
          <Icon className="size-[1.05rem] shrink-0" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

/** Wordmark shared by the desktop sidebar and the mobile drawer. */
function Brand() {
  return (
    <Link to="/admin" className="font-mono text-sm font-semibold tracking-tight">
      <span className="text-primary">/</span>admin
    </Link>
  )
}

/**
 * Authenticated admin shell: a fixed sidebar of section links on the left, a
 * header with the current user, logout, and theme toggle, and a scrollable
 * content outlet. The sidebar collapses into a slide-over drawer on small
 * screens.
 */
export function AdminLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <div className="bg-background min-h-screen">
      {/* Desktop sidebar */}
      <aside className="bg-card fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r px-4 py-6 lg:flex">
        <div className="px-2 pb-6">
          <Brand />
        </div>
        <NavItems />
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.div
              className="bg-foreground/20 absolute inset-0 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="bg-card absolute inset-y-0 left-0 flex w-64 flex-col border-r px-4 py-6"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.2 }}
            >
              <div className="flex items-center justify-between px-2 pb-6">
                <Brand />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </Button>
              </div>
              <NavItems onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Content column */}
      <div className="lg:pl-60">
        <header className="bg-background/80 sticky top-0 z-20 border-b backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>

            <div className="ml-auto flex items-center gap-2">
              {user ? (
                <span className="text-muted-foreground mr-1 hidden text-sm sm:inline">
                  Signed in as{' '}
                  <span className="text-foreground font-medium">
                    {user.username}
                  </span>
                </span>
              ) : null}
              <ThemeToggle />
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="size-4" /> Sign out
              </Button>
            </div>
          </div>
        </header>

        <main className="px-4 py-8 sm:px-6 sm:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

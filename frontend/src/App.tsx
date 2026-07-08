import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Loader2 } from 'lucide-react'

import { PublicLayout } from '@/components/layouts/public-layout'
import { ProtectedRoute } from '@/features/auth/ProtectedRoute'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

// The entire admin area is code-split out of the initial (public) bundle — a
// visitor to `/` never downloads the CRUD screens, dialogs, or their deps.
const AdminLayout = lazy(() =>
  import('@/components/layouts/admin-layout').then((m) => ({
    default: m.AdminLayout,
  }))
)
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({
    default: m.AdminLoginPage,
  }))
)
const AdminPage = lazy(() =>
  import('@/pages/admin/AdminPage').then((m) => ({ default: m.AdminPage }))
)
const AdminCollectionPage = lazy(() =>
  import('@/pages/admin/AdminCollectionPage').then((m) => ({
    default: m.AdminCollectionPage,
  }))
)
const AdminProfilePage = lazy(() =>
  import('@/pages/admin/AdminProfilePage').then((m) => ({
    default: m.AdminProfilePage,
  }))
)
const AdminMessagesPage = lazy(() =>
  import('@/pages/admin/AdminMessagesPage').then((m) => ({
    default: m.AdminMessagesPage,
  }))
)

// The reorderable collections all render the generic list screen, keyed by
// route segment. Profile and Messages have bespoke screens.
const COLLECTION_SEGMENTS = [
  'experience',
  'projects',
  'skills',
  'competitive',
  'achievements',
  'education',
  'research',
]

/** Full-screen fallback while a lazy admin chunk loads. */
function RouteFallback() {
  return (
    <div
      role="status"
      className="flex min-h-screen items-center justify-center"
    >
      <Loader2 className="text-muted-foreground size-6 animate-spin" aria-hidden />
      <span className="sr-only">Loading…</span>
    </div>
  )
}

function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Public site, wrapped in the nav/footer shell. */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
        </Route>

        {/* Admin login — standalone chrome, no guard. */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Admin area — guarded, inside the sidebar shell. */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminPage />} />
            <Route path="profile" element={<AdminProfilePage />} />
            <Route path="messages" element={<AdminMessagesPage />} />
            {COLLECTION_SEGMENTS.map((segment) => (
              <Route
                key={segment}
                path={segment}
                element={<AdminCollectionPage segment={segment} />}
              />
            ))}
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default App

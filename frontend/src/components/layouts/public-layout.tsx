import { Outlet } from 'react-router-dom'

import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'

/** Public-site chrome: sticky nav + routed content + footer. */
export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Keyboard skip link — first focusable element, visually hidden until focused. */}
      <a
        href="#main"
        className="bg-background text-foreground focus:ring-ring/50 sr-only rounded-md border px-4 py-2 text-sm font-medium shadow-md focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:ring-[3px]"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

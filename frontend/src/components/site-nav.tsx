import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/container'
import { ThemeToggle } from '@/components/theme-toggle'
import { useScrollSpy } from '@/hooks/useScrollSpy'

/**
 * Anchor targets in page order. `hideOnMd` trims the desktop bar on narrower
 * viewports where all eight would crowd; the mobile drawer always lists every
 * one. The `id`s match each section's `id`, driving the scroll-spy highlight.
 */
const NAV_LINKS: { id: string; label: string; hideOnMd?: boolean }[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills', hideOnMd: true },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'competitive', label: 'CP' },
  { id: 'achievements', label: 'Awards', hideOnMd: true },
  { id: 'education', label: 'Education', hideOnMd: true },
]

const SPY_IDS = NAV_LINKS.map((l) => l.id)

/** Sticky, translucent top bar: scroll-spy anchors + theme toggle. */
export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = useScrollSpy(SPY_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [open])

  // Close the drawer on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors',
        scrolled
          ? 'border-b bg-background/80 backdrop-blur-md'
          : 'border-b border-transparent'
      )}
    >
      <Container size="wide">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#top"
            className="rounded-md font-mono text-sm font-semibold tracking-tight outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px]"
            onClick={() => setOpen(false)}
          >
            <span className="text-primary">/</span>portfolio
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={activeId === link.id ? 'true' : undefined}
                className={cn(
                  'relative rounded-md px-3 py-2 text-sm outline-none transition-colors focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                  activeId === link.id
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground',
                  link.hideOnMd && 'hidden lg:inline-flex'
                )}
              >
                {link.label}
                {activeId === link.id ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="bg-primary absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button asChild size="sm" className="hidden md:inline-flex">
              <a href="#contact">Get in touch</a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </Button>
          </div>
        </div>
      </Container>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              className="bg-foreground/20 absolute inset-0 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              id="mobile-nav"
              aria-label="Site menu"
              className="bg-background absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col border-l p-4 shadow-xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between px-2 pb-4">
                <span className="font-mono text-sm font-semibold tracking-tight">
                  <span className="text-primary">/</span>portfolio
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X />
                </Button>
              </div>
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={activeId === link.id ? 'true' : undefined}
                    className={cn(
                      'rounded-md px-3 py-2.5 text-sm outline-none transition-colors focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                      activeId === link.id
                        ? 'text-foreground bg-accent font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    )}
                  >
                    {link.label}
                  </a>
                ))}
                <Button asChild size="lg" className="mt-3 w-full">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    Get in touch
                  </a>
                </Button>
              </nav>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

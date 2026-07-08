import { Link } from 'react-router-dom'

import { Container } from '@/components/container'

/** Minimal editorial footer. */
export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t py-10">
      <Container size="wide">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-muted-foreground text-sm">
            <span className="text-primary font-mono">/</span>portfolio — ©{' '}
            {year}, built with React &amp; Spring Boot.
          </p>
          <div className="flex items-center gap-5 text-sm">
            <a
              href="#about"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Projects
            </a>
            <Link
              to="/admin/login"
              className="text-muted-foreground hover:text-foreground font-mono text-xs transition-colors"
            >
              admin
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}

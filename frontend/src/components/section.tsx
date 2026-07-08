import * as React from 'react'
import { motion } from 'framer-motion'

import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Container } from '@/components/container'

/**
 * A page section with consistent vertical rhythm. Renders a `<section>` (with
 * an optional anchor `id`) wrapping a Container. Set `bordered` for a hairline
 * top rule between stacked sections.
 */
function Section({
  className,
  containerSize = 'default',
  bordered = false,
  children,
  ...props
}: React.ComponentProps<'section'> & {
  containerSize?: 'prose' | 'default' | 'wide'
  bordered?: boolean
}) {
  return (
    <section
      className={cn(
        'scroll-mt-20 py-16 sm:py-24',
        bordered && 'border-t',
        className
      )}
      {...props}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  )
}

/**
 * Section header block: a mono uppercase eyebrow, a display heading, and an
 * optional lead paragraph. Reveals on scroll into view.
 */
function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        align === 'center' && 'mx-auto items-center text-center',
        className
      )}
    >
      {eyebrow ? <Badge variant="eyebrow">{eyebrow}</Badge> : null}
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground text-lg text-balance">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

export { Section, SectionHeading }

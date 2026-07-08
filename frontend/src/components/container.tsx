import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * Centered content column with responsive gutters. The editorial default is a
 * ~72rem measure; pass `size="prose"` for text-heavy blocks or `size="wide"`
 * for full-bleed grids.
 */
function Container({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<'div'> & {
  size?: 'prose' | 'default' | 'wide'
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6 sm:px-8',
        size === 'prose' && 'max-w-2xl',
        size === 'default' && 'max-w-5xl',
        size === 'wide' && 'max-w-6xl',
        className
      )}
      {...props}
    />
  )
}

export { Container }

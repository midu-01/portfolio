import { AlertCircle, RefreshCw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Container } from '@/components/container'

/**
 * Shown when the portfolio fetch fails (backend down, network error). Offers a
 * retry that re-runs the fetch via the hook's `reload`.
 */
export function PortfolioError({ onRetry }: { onRetry: () => void }) {
  return (
    <Container size="default" className="py-28 sm:py-40">
      <div className="mx-auto flex max-w-md flex-col items-center gap-5 text-center">
        <span className="bg-destructive/10 text-destructive flex size-14 items-center justify-center rounded-full">
          <AlertCircle className="size-7" />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Couldn't load the portfolio
          </h1>
          <p className="text-muted-foreground text-balance">
            The server didn't respond. It may be starting up or temporarily
            unavailable — please try again in a moment.
          </p>
        </div>
        <Button onClick={onRetry} size="lg">
          <RefreshCw /> Try again
        </Button>
      </div>
    </Container>
  )
}

import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Container } from '@/components/container'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

/**
 * App-wide error boundary. Catches render-time exceptions anywhere below it and
 * shows a friendly, recoverable fallback instead of a blank white screen. A
 * full reload is the simplest reliable recovery for a SPA.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Surface for debugging; a real deployment would forward this to a service.
    console.error('Unhandled UI error:', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <Container size="default" className="py-28 sm:py-40">
        <div
          role="alert"
          className="mx-auto flex max-w-md flex-col items-center gap-5 text-center"
        >
          <span className="bg-destructive/10 text-destructive flex size-14 items-center justify-center rounded-full">
            <AlertTriangle className="size-7" />
          </span>
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              Something went wrong
            </h1>
            <p className="text-muted-foreground text-balance">
              An unexpected error interrupted the page. Reloading usually clears
              it.
            </p>
          </div>
          <Button size="lg" onClick={() => window.location.reload()}>
            <RefreshCw /> Reload page
          </Button>
        </div>
      </Container>
    )
  }
}

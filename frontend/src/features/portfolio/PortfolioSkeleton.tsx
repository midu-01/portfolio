import { Container } from '@/components/container'
import { Skeleton } from '@/components/ui/skeleton'

/**
 * Full-page loading placeholder shown while `GET /api/public/portfolio` is in
 * flight. Mirrors the real layout's rhythm (hero → stat band → card grid) so
 * the transition to loaded content doesn't jump.
 */
export function PortfolioSkeleton() {
  return (
    <div aria-hidden className="animate-in fade-in">
      {/* Hero */}
      <section className="pt-20 pb-14 sm:pt-28 sm:pb-20">
        <Container size="wide">
          <div className="flex max-w-3xl flex-col gap-6">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-14 w-3/4 sm:h-20" />
            <Skeleton className="h-6 w-full max-w-xl" />
            <Skeleton className="h-4 w-48" />
            <div className="mt-2 flex gap-3">
              <Skeleton className="h-10 w-40 rounded-md" />
              <Skeleton className="h-10 w-40 rounded-md" />
            </div>
          </div>
        </Container>
      </section>

      {/* A representative content block */}
      <Container size="wide" className="py-16 sm:py-24">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-9 w-64" />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="bg-card flex flex-col gap-4 rounded-2xl border p-6"
            >
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <div className="mt-2 flex gap-2">
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

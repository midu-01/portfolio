import { ArrowUpRight } from 'lucide-react'

import type { CompetitiveProfile } from '@/types/portfolio'
import { cn } from '@/lib/utils'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'

/** Leading integer of a "1000+" style count, or 0 if unparseable. */
function leadingCount(value: string | null): number {
  if (!value) return 0
  const match = value.match(/\d[\d,]*/)
  return match ? Number(match[0].replace(/,/g, '')) : 0
}

/** Sums the per-platform problem counts into a single "2000+" headline. */
function totalProblems(profiles: CompetitiveProfile[]): string | null {
  const total = profiles.reduce((sum, p) => sum + leadingCount(p.problemsSolved), 0)
  return total > 0 ? `${total}+` : null
}

/**
 * Picks the platform to headline: the highest-rated one that also has a rank
 * title (e.g. CodeForces "Specialist"), falling back to the highest rated.
 */
function primaryProfile(
  profiles: CompetitiveProfile[]
): CompetitiveProfile | null {
  const rated = profiles.filter((p) => p.rating != null)
  if (rated.length === 0) return null
  const titled = rated.filter((p) => p.rankTitle)
  const pool = titled.length > 0 ? titled : rated
  return pool.reduce((best, p) => (p.rating! > best.rating! ? p : best))
}

function PlatformCard({ profile }: { profile: CompetitiveProfile }) {
  const Wrapper = profile.profileUrl ? 'a' : 'div'
  return (
    <Wrapper
      {...(profile.profileUrl
        ? {
            href: profile.profileUrl,
            target: '_blank',
            rel: 'noreferrer',
          }
        : {})}
      className={cn(
        'group bg-card/60 relative flex flex-col gap-3 rounded-2xl border p-5 backdrop-blur-sm transition-colors',
        profile.profileUrl && 'hover:border-primary/40 hover:bg-card'
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">{profile.platform}</span>
        {profile.profileUrl ? (
          <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-4 transition-colors" />
        ) : null}
      </div>
      <div className="flex items-end gap-2">
        {profile.rating != null ? (
          <span className="font-mono text-3xl font-semibold tracking-tight">
            {profile.rating}
          </span>
        ) : (
          <span className="text-muted-foreground font-mono text-3xl font-semibold tracking-tight">
            —
          </span>
        )}
        {profile.rankTitle ? (
          <span className="text-primary mb-1 text-xs font-medium">
            {profile.rankTitle}
          </span>
        ) : null}
      </div>
      {profile.problemsSolved ? (
        <div className="text-muted-foreground text-xs">
          <span className="text-foreground font-mono font-medium">
            {profile.problemsSolved}
          </span>{' '}
          solved
        </div>
      ) : null}
    </Wrapper>
  )
}

/**
 * Competitive Programming — the differentiator. A bold band with an oversized
 * mono headline ("Specialist 1542"), a total-problems figure, and a grid of
 * per-platform cards that link out when a profile URL is set.
 */
export function CompetitiveSection({
  profiles,
}: {
  profiles: CompetitiveProfile[]
}) {
  if (profiles.length === 0) return null

  const primary = primaryProfile(profiles)
  const total = totalProblems(profiles)

  return (
    <Section id="competitive" bordered containerSize="wide">
      <SectionHeading
        eyebrow="Competitive Programming"
        title="Sharpened on the clock"
        description="Years of contest problem-solving — the backbone of how I reason about hard problems."
      />

      <FadeIn className="mt-10">
        <div className="relative overflow-hidden rounded-3xl border">
          {/* Distinctive accent wash — sets this band apart from the page. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_120%_at_0%_0%,var(--color-primary)/14%,transparent_55%)]"
          />
          <div className="bg-card/40 backdrop-blur-sm">
            {/* Headline figures */}
            <div className="grid gap-px sm:grid-cols-2">
              {primary ? (
                <div className="flex flex-col justify-center gap-1 p-8 sm:p-10">
                  <span className="text-muted-foreground font-mono text-xs uppercase tracking-[0.2em]">
                    {primary.platform}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    {primary.rankTitle ? (
                      <span className="text-primary text-2xl font-semibold tracking-tight sm:text-3xl">
                        {primary.rankTitle}
                      </span>
                    ) : null}
                    <span className="font-mono text-5xl font-bold tracking-tighter tabular-nums sm:text-7xl">
                      {primary.rating}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-sm">
                    Current rating
                  </span>
                </div>
              ) : null}

              {total ? (
                <div
                  className={cn(
                    'flex flex-col justify-center gap-1 p-8 sm:p-10',
                    primary && 'border-t sm:border-t-0 sm:border-l'
                  )}
                >
                  <span className="text-muted-foreground font-mono text-xs uppercase tracking-[0.2em]">
                    Across all platforms
                  </span>
                  <span className="font-mono text-5xl font-bold tracking-tighter tabular-nums sm:text-7xl">
                    {total}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    Problems solved
                  </span>
                </div>
              ) : null}
            </div>

            {/* Per-platform cards */}
            <div className="grid gap-4 border-t p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
              {profiles.map((profile) => (
                <PlatformCard key={profile.id} profile={profile} />
              ))}
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}

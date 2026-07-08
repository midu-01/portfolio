import type { Experience } from '@/types/portfolio'
import { Badge } from '@/components/ui/badge'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'
import { formatDateRange } from '@/features/portfolio/format'

/**
 * Experience: a vertical timeline. Each entry sits to the right of a rail with
 * a terracotta node; role, company, dates, and achievement bullets read top to
 * bottom. The rail is drawn per-item so the last node terminates cleanly.
 */
export function ExperienceSection({
  experiences,
}: {
  experiences: Experience[]
}) {
  if (experiences.length === 0) return null

  return (
    <Section id="experience" bordered containerSize="wide">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked"
        description="Roles and the impact I shipped in each."
      />
      <ol className="mt-12 flex flex-col">
        {experiences.map((exp, i) => {
          const isLast = i === experiences.length - 1
          return (
            <li key={exp.id} className="relative pl-10 sm:pl-12">
              {/* Vertical rail — hidden on the final item's lower half. */}
              {!isLast ? (
                <span
                  aria-hidden
                  className="bg-border absolute left-[7px] top-2 h-full w-px sm:left-[9px]"
                />
              ) : null}
              {/* Node */}
              <span
                aria-hidden
                className="border-background bg-primary absolute left-0 top-1.5 size-3.5 rounded-full border-2 ring-2 ring-primary/25 sm:size-[18px]"
              />

              <FadeIn className={isLast ? 'pb-0' : 'pb-12'}>
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {exp.role}
                    </h3>
                    <Badge variant="muted" className="font-mono text-xs">
                      {formatDateRange(exp.startDate, exp.endDate)}
                    </Badge>
                  </div>
                  <p className="text-primary text-sm font-medium">
                    {exp.company}
                    {exp.location ? (
                      <span className="text-muted-foreground font-normal">
                        {' · '}
                        {exp.location}
                      </span>
                    ) : null}
                  </p>
                  {exp.bullets && exp.bullets.length > 0 ? (
                    <ul className="text-muted-foreground mt-2 flex flex-col gap-2 text-sm leading-relaxed">
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi} className="flex gap-2.5">
                          <span
                            aria-hidden
                            className="bg-primary/60 mt-2 size-1.5 shrink-0 rounded-full"
                          />
                          <span className="text-pretty">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </FadeIn>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

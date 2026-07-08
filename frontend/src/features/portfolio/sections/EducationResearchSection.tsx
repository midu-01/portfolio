import type { ComponentType, ReactNode } from 'react'
import { GraduationCap, FlaskConical } from 'lucide-react'

import type { Education, Research } from '@/types/portfolio'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'
import { formatDateRange } from '@/features/portfolio/format'

function EducationCard({ education }: { education: Education }) {
  const range = formatDateRange(education.startDate, education.endDate)
  return (
    <div className="bg-card card-hover flex flex-col gap-1 rounded-2xl border p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold tracking-tight">{education.degree}</h3>
        {range ? (
          <span className="text-muted-foreground shrink-0 font-mono text-xs">
            {range}
          </span>
        ) : null}
      </div>
      <p className="text-primary text-sm font-medium">
        {education.institution}
      </p>
      {education.cgpa != null ? (
        <p className="text-muted-foreground mt-1 text-sm">
          CGPA{' '}
          <span className="text-foreground font-mono font-medium">
            {education.cgpa.toFixed(2)}
          </span>
        </p>
      ) : null}
    </div>
  )
}

function ResearchCard({ research }: { research: Research }) {
  return (
    <div className="bg-card card-hover flex flex-col gap-1 rounded-2xl border p-6">
      <h3 className="font-semibold tracking-tight text-pretty">
        {research.title}
      </h3>
      {research.description ? (
        <p className="text-muted-foreground text-sm leading-relaxed">
          {research.description}
        </p>
      ) : null}
      {research.supervisor ? (
        <p className="text-muted-foreground mt-1 text-sm">
          <span className="text-foreground/80 font-medium">Supervisor:</span>{' '}
          {research.supervisor}
        </p>
      ) : null}
    </div>
  )
}

/** A titled column with an icon eyebrow and a stack of cards. */
function Column({
  Icon,
  label,
  children,
}: {
  Icon: ComponentType<{ className?: string }>
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-muted-foreground flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em]">
        <Icon className="text-primary size-4" aria-hidden />
        {label}
      </div>
      {children}
    </div>
  )
}

/**
 * Education & Research side by side on desktop, stacked on mobile. Either
 * column is omitted when its collection is empty; the whole section hides if
 * both are.
 */
export function EducationResearchSection({
  educations,
  research,
}: {
  educations: Education[]
  research: Research[]
}) {
  if (educations.length === 0 && research.length === 0) return null

  return (
    <Section id="education" bordered containerSize="wide">
      <SectionHeading eyebrow="Background" title="Education & research" />
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-12">
        {educations.length > 0 ? (
          <FadeIn>
            <Column Icon={GraduationCap} label="Education">
              <div className="flex flex-col gap-4">
                {educations.map((education) => (
                  <EducationCard key={education.id} education={education} />
                ))}
              </div>
            </Column>
          </FadeIn>
        ) : null}

        {research.length > 0 ? (
          <FadeIn delay={0.1}>
            <Column Icon={FlaskConical} label="Research">
              <div className="flex flex-col gap-4">
                {research.map((item) => (
                  <ResearchCard key={item.id} research={item} />
                ))}
              </div>
            </Column>
          </FadeIn>
        ) : null}
      </div>
    </Section>
  )
}

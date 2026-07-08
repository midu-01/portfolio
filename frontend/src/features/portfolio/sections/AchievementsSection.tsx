import { Trophy } from 'lucide-react'

import type { Achievement } from '@/types/portfolio'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'

/**
 * Achievements: a clean list of honours, each with a trophy marker, title,
 * optional description, and a year pill. Two columns on wide screens.
 */
export function AchievementsSection({
  achievements,
}: {
  achievements: Achievement[]
}) {
  if (achievements.length === 0) return null

  return (
    <Section id="achievements" bordered containerSize="wide">
      <SectionHeading
        eyebrow="Recognition"
        title="Achievements"
        description="Contests placed and milestones along the way."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {achievements.map((achievement, i) => (
          <FadeIn key={achievement.id} delay={(i % 2) * 0.05}>
            <div className="bg-card card-hover flex h-full items-start gap-4 rounded-2xl border p-5">
              <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
                <Trophy className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-medium leading-snug text-pretty">
                    {achievement.title}
                  </h3>
                  {achievement.date ? (
                    <span className="text-muted-foreground shrink-0 font-mono text-xs">
                      {achievement.date}
                    </span>
                  ) : null}
                </div>
                {achievement.description ? (
                  <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                ) : null}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}

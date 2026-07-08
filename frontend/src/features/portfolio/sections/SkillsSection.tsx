import type { SkillCategory } from '@/types/portfolio'
import { Badge } from '@/components/ui/badge'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'

/**
 * Skills: each category is a labelled cluster of pills. A two-column grid on
 * desktop keeps long lists readable. Categories with no items are skipped.
 */
export function SkillsSection({
  categories,
}: {
  categories: SkillCategory[]
}) {
  const withItems = categories.filter((c) => c.items && c.items.length > 0)
  if (withItems.length === 0) return null

  return (
    <Section id="skills" bordered containerSize="wide">
      <SectionHeading
        eyebrow="Toolbox"
        title="Skills & technologies"
        description="The languages, frameworks, and tools I reach for."
      />
      <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {withItems.map((category, i) => (
          <FadeIn key={category.id} delay={(i % 2) * 0.05}>
            <div className="flex flex-col gap-3">
              <h3 className="text-muted-foreground font-mono text-xs uppercase tracking-[0.2em]">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items!.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="px-3 py-1 text-sm"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}

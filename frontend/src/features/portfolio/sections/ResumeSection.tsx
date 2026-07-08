import { Download, FileText } from 'lucide-react'

import type { Profile } from '@/types/portfolio'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'
import { Button } from '@/components/ui/button'

/**
 * A dedicated resume download. Rendered only when a resume PDF has been
 * uploaded (`resumeUrl` non-null — the caller gates on `resumeAvailable`).
 * A single prominent card with a direct download button.
 */
export function ResumeSection({
  profile,
  resumeUrl,
}: {
  profile: Profile
  resumeUrl: string
}) {
  return (
    <Section id="resume" bordered containerSize="wide">
      <SectionHeading
        eyebrow="Resume"
        title="Download my resume"
        description="Grab a PDF copy of my full resume — experience, projects, and skills in one place."
      />
      <FadeIn className="mt-10">
        <div className="bg-card card-hover flex flex-col items-start gap-6 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-4">
            <span className="bg-primary/10 text-primary flex size-12 shrink-0 items-center justify-center rounded-full">
              <FileText className="size-6" aria-hidden />
            </span>
            <div className="min-w-0">
              <h3 className="font-medium leading-snug">
                {profile.fullName} — Resume
              </h3>
              <p className="text-muted-foreground mt-0.5 text-sm">
                PDF · always the latest version
              </p>
            </div>
          </div>
          <Button size="lg" asChild className="shrink-0">
            <a href={resumeUrl}>
              <Download /> Download resume
            </a>
          </Button>
        </div>
      </FadeIn>
    </Section>
  )
}

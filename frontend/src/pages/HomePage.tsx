import { usePortfolio } from '@/features/portfolio/usePortfolio'
import { resumeDownloadUrl } from '@/features/portfolio/api'
import { PortfolioSkeleton } from '@/features/portfolio/PortfolioSkeleton'
import { PortfolioError } from '@/features/portfolio/PortfolioError'
import { Seo } from '@/features/portfolio/Seo'
import { HeroSection } from '@/features/portfolio/sections/HeroSection'
import { AboutSection } from '@/features/portfolio/sections/AboutSection'
import { SkillsSection } from '@/features/portfolio/sections/SkillsSection'
import { ExperienceSection } from '@/features/portfolio/sections/ExperienceSection'
import { ProjectsSection } from '@/features/portfolio/sections/ProjectsSection'
import { CompetitiveSection } from '@/features/portfolio/sections/CompetitiveSection'
import { AchievementsSection } from '@/features/portfolio/sections/AchievementsSection'
import { EducationResearchSection } from '@/features/portfolio/sections/EducationResearchSection'
import { ResumeSection } from '@/features/portfolio/sections/ResumeSection'
import { ContactSection } from '@/features/portfolio/sections/ContactSection'

/**
 * The public portfolio. Fetches `GET /api/public/portfolio` exactly once and
 * renders every section from that payload — nothing here is hardcoded. Each
 * section self-hides when its slice of data is empty, so the page adapts to
 * whatever is seeded. Shows a skeleton while loading and a retryable error
 * state on failure.
 */
export function HomePage() {
  const { status, data, reload } = usePortfolio()

  if (status === 'loading') return <PortfolioSkeleton />
  if (status === 'error' || !data) return <PortfolioError onRetry={reload} />

  const { profile } = data
  const resumeUrl = data.resumeAvailable ? resumeDownloadUrl() : null

  return (
    <>
      {profile ? <Seo profile={profile} data={data} /> : null}

      {profile ? (
        <HeroSection profile={profile} resumeUrl={resumeUrl} />
      ) : null}

      {profile ? <AboutSection profile={profile} data={data} /> : null}

      <SkillsSection categories={data.skillCategories} />
      <ExperienceSection experiences={data.experiences} />
      <ProjectsSection projects={data.projects} />
      <CompetitiveSection profiles={data.competitiveProfiles} />
      <AchievementsSection achievements={data.achievements} />
      <EducationResearchSection
        educations={data.educations}
        research={data.research}
      />

      {profile && resumeUrl ? (
        <ResumeSection profile={profile} resumeUrl={resumeUrl} />
      ) : null}

      {profile ? <ContactSection profile={profile} /> : null}
    </>
  )
}

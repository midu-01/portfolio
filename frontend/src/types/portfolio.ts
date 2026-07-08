/**
 * TypeScript mirror of the backend `PortfolioResponse` and its nested DTOs
 * (see backend `com.portfolio.dto`). Dates arrive as ISO strings over JSON:
 * `LocalDate` → 'YYYY-MM-DD', `Instant` → RFC-3339. A null `endDate` means
 * "Present"; a null `profile` means none has been seeded.
 */

export interface SocialLinks {
  github: string | null
  linkedin: string | null
  portfolio: string | null
  codeforces: string | null
  atcoder: string | null
  leetcode: string | null
}

export interface Profile {
  id: string
  fullName: string
  title: string
  tagline: string | null
  bio: string | null
  email: string
  phone: string | null
  location: string | null
  socialLinks: SocialLinks | null
  resumeUrl: string | null
  avatarUrl: string | null
}

export interface Experience {
  id: string
  company: string
  role: string
  location: string | null
  startDate: string
  endDate: string | null
  bullets: string[] | null
  order: number
}

export interface Project {
  id: string
  title: string
  description: string | null
  techStack: string[] | null
  liveUrl: string | null
  repoUrl: string | null
  imageUrl: string | null
  startDate: string | null
  endDate: string | null
  featured: boolean
  order: number
}

export interface SkillCategory {
  id: string
  name: string
  items: string[] | null
  order: number
}

export interface CompetitiveProfile {
  id: string
  platform: string
  rating: number | null
  rankTitle: string | null
  problemsSolved: string | null
  profileUrl: string | null
  order: number
}

export interface Achievement {
  id: string
  title: string
  description: string | null
  date: string | null
  order: number
}

export interface Education {
  id: string
  institution: string
  degree: string
  cgpa: number | null
  startDate: string | null
  endDate: string | null
  order: number
}

export interface Research {
  id: string
  title: string
  description: string | null
  supervisor: string | null
  order: number
}

/** The whole public site in one payload — `GET /api/public/portfolio`. */
export interface Portfolio {
  profile: Profile | null
  experiences: Experience[]
  projects: Project[]
  skillCategories: SkillCategory[]
  competitiveProfiles: CompetitiveProfile[]
  achievements: Achievement[]
  educations: Education[]
  research: Research[]
  /** Whether a resume PDF has been uploaded and can be downloaded from
   *  `GET /api/public/resume`. */
  resumeAvailable: boolean
}

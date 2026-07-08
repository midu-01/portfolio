import type { FieldDef } from '@/features/admin/fields'
import { formatDateRange } from '@/features/portfolio/format'
import type {
  Achievement,
  CompetitiveProfile,
  Education,
  Experience,
  Project,
  Research,
  SkillCategory,
} from '@/types/portfolio'

/** Minimal shape every admin collection row shares. */
export interface AdminEntity {
  id: string
  order: number
  [key: string]: unknown
}

/**
 * Declarative description of one reorderable admin collection — its API path,
 * the fields its create/edit form renders, and how a list row is labeled. One
 * config drives {@link ResourceListPage} for every collection.
 */
export interface ResourceConfig<T extends { id: string; order: number }> {
  /** Route segment under `/admin` (matches an `ADMIN_NAV` entry). */
  segment: string
  /** Path under `/api/admin/`. */
  apiPath: string
  /** Plural heading, e.g. "Projects". */
  title: string
  /** Singular noun for dialogs/toasts, e.g. "project". */
  singular: string
  fields: FieldDef[]
  /** Primary label for a list row. */
  primary: (item: T) => string
  /** Optional secondary line. */
  secondary?: (item: T) => string | null
  /** Optional small badges (tech, tags, meta). */
  badges?: (item: T) => string[]
}

/** Authors a config with concrete typing, then erases it for the registry. */
function defineResource<T extends { id: string; order: number }>(
  config: ResourceConfig<T>
): ResourceConfig<AdminEntity> {
  return config as unknown as ResourceConfig<AdminEntity>
}

const experiences = defineResource<Experience>({
  segment: 'experience',
  apiPath: 'experiences',
  title: 'Experience',
  singular: 'experience',
  fields: [
    { key: 'company', label: 'Company', type: 'text', required: true },
    { key: 'role', label: 'Role', type: 'text', required: true },
    { key: 'location', label: 'Location', type: 'text' },
    { key: 'startDate', label: 'Start date', type: 'date', required: true },
    {
      key: 'endDate',
      label: 'End date',
      type: 'date',
      help: 'Leave blank for “Present”.',
    },
    {
      key: 'bullets',
      label: 'Highlights',
      type: 'stringList',
      help: 'One bullet per line.',
    },
  ],
  primary: (e) => `${e.role} · ${e.company}`,
  secondary: (e) =>
    [formatDateRange(e.startDate, e.endDate), e.location]
      .filter(Boolean)
      .join('  ·  ') || null,
})

const projects = defineResource<Project>({
  segment: 'projects',
  apiPath: 'projects',
  title: 'Projects',
  singular: 'project',
  fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'description', label: 'Description', type: 'textarea' },
    {
      key: 'techStack',
      label: 'Tech stack',
      type: 'stringList',
      help: 'One technology per line.',
    },
    { key: 'liveUrl', label: 'Live URL', type: 'url' },
    { key: 'repoUrl', label: 'Repo URL', type: 'url' },
    { key: 'imageUrl', label: 'Image URL', type: 'url' },
    { key: 'startDate', label: 'Start date', type: 'date' },
    { key: 'endDate', label: 'End date', type: 'date' },
    { key: 'featured', label: 'Featured', type: 'boolean' },
  ],
  primary: (p) => p.title,
  secondary: (p) => p.description,
  badges: (p) => [
    ...(p.featured ? ['Featured'] : []),
    ...(p.techStack ?? []).slice(0, 4),
  ],
})

const skills = defineResource<SkillCategory>({
  segment: 'skills',
  apiPath: 'skill-categories',
  title: 'Skills',
  singular: 'skill category',
  fields: [
    { key: 'name', label: 'Category name', type: 'text', required: true },
    {
      key: 'items',
      label: 'Skills',
      type: 'stringList',
      help: 'One skill per line.',
    },
  ],
  primary: (s) => s.name,
  badges: (s) => (s.items ?? []).slice(0, 8),
})

const competitive = defineResource<CompetitiveProfile>({
  segment: 'competitive',
  apiPath: 'competitive-profiles',
  title: 'Competitive',
  singular: 'competitive profile',
  fields: [
    { key: 'platform', label: 'Platform', type: 'text', required: true },
    { key: 'rating', label: 'Rating', type: 'number' },
    { key: 'rankTitle', label: 'Rank title', type: 'text' },
    {
      key: 'problemsSolved',
      label: 'Problems solved',
      type: 'text',
      placeholder: 'e.g. 1000+',
    },
    { key: 'profileUrl', label: 'Profile URL', type: 'url' },
  ],
  primary: (c) => c.platform,
  secondary: (c) =>
    [c.rankTitle, c.rating != null ? `Rating ${c.rating}` : null]
      .filter(Boolean)
      .join('  ·  ') || null,
  badges: (c) => (c.problemsSolved ? [`${c.problemsSolved} solved`] : []),
})

const achievements = defineResource<Achievement>({
  segment: 'achievements',
  apiPath: 'achievements',
  title: 'Achievements',
  singular: 'achievement',
  fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'date', label: 'Date', type: 'text', placeholder: 'e.g. 2024' },
  ],
  primary: (a) => a.title,
  secondary: (a) => a.description,
  badges: (a) => (a.date ? [a.date] : []),
})

const education = defineResource<Education>({
  segment: 'education',
  apiPath: 'educations',
  title: 'Education',
  singular: 'education entry',
  fields: [
    { key: 'institution', label: 'Institution', type: 'text', required: true },
    { key: 'degree', label: 'Degree', type: 'text', required: true },
    { key: 'cgpa', label: 'CGPA', type: 'number' },
    { key: 'startDate', label: 'Start date', type: 'date' },
    { key: 'endDate', label: 'End date', type: 'date' },
  ],
  primary: (e) => e.degree,
  secondary: (e) =>
    [e.institution, formatDateRange(e.startDate, e.endDate)]
      .filter(Boolean)
      .join('  ·  ') || null,
  badges: (e) => (e.cgpa != null ? [`CGPA ${e.cgpa}`] : []),
})

const research = defineResource<Research>({
  segment: 'research',
  apiPath: 'research',
  title: 'Research',
  singular: 'research entry',
  fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'supervisor', label: 'Supervisor', type: 'text' },
  ],
  primary: (r) => r.title,
  secondary: (r) => r.supervisor ?? r.description,
})

/** Registry of every reorderable collection, keyed by route segment. */
export const RESOURCES: Record<string, ResourceConfig<AdminEntity>> = {
  experience: experiences,
  projects,
  skills,
  competitive,
  achievements,
  education,
  research,
}

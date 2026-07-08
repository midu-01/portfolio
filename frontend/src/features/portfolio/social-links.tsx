import type { ComponentType } from 'react'

import type { SocialLinks } from '@/types/portfolio'
import {
  GithubIcon,
  LinkedinIcon,
  CodeforcesIcon,
  AtcoderIcon,
  LeetcodeIcon,
  GlobeIcon,
} from '@/components/social-icons'

export interface SocialLink {
  key: keyof SocialLinks
  label: string
  href: string
  Icon: ComponentType<{ className?: string }>
}

/** Display order + labels + brand glyph for each social platform. */
const SOCIAL_ORDER: {
  key: keyof SocialLinks
  label: string
  Icon: ComponentType<{ className?: string }>
}[] = [
  { key: 'github', label: 'GitHub', Icon: GithubIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedinIcon },
  { key: 'codeforces', label: 'CodeForces', Icon: CodeforcesIcon },
  { key: 'atcoder', label: 'AtCoder', Icon: AtcoderIcon },
  { key: 'leetcode', label: 'LeetCode', Icon: LeetcodeIcon },
  { key: 'portfolio', label: 'Website', Icon: GlobeIcon },
]

/**
 * Flattens a nullable `SocialLinks` object into an ordered list of present
 * links only — any field that is null/empty is dropped, so the caller can map
 * without null checks. Returns `[]` for a null `socialLinks`.
 */
export function resolveSocialLinks(
  links: SocialLinks | null | undefined
): SocialLink[] {
  if (!links) return []
  return SOCIAL_ORDER.flatMap(({ key, label, Icon }) => {
    const href = links[key]
    return href ? [{ key, label, href, Icon }] : []
  })
}

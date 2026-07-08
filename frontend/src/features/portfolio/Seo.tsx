import { useEffect } from 'react'

import type { Portfolio, Profile } from '@/types/portfolio'
import { resolveSocialLinks } from '@/features/portfolio/social-links'

/** Upserts a `<meta name>` / `<meta property>` tag in <head>. */
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Builds the schema.org Person JSON-LD from the live profile. */
function personSchema(profile: Profile, data: Portfolio) {
  const sameAs = resolveSocialLinks(profile.socialLinks).map((s) => s.href)
  const edu = data.educations[0]
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: profile.title,
    ...(profile.bio ? { description: profile.bio } : {}),
    email: `mailto:${profile.email}`,
    ...(profile.location ? { address: profile.location } : {}),
    ...(profile.avatarUrl ? { image: profile.avatarUrl } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(edu
      ? { alumniOf: { '@type': 'CollegeOrUniversity', name: edu.institution } }
      : {}),
  }
}

/**
 * Runtime SEO: refines the document title + description from the fetched profile
 * and injects a schema.org Person JSON-LD block. The static tags in index.html
 * cover crawlers that don't run JS; this enriches them once real data loads.
 * Renders nothing.
 */
export function Seo({ profile, data }: { profile: Profile; data: Portfolio }) {
  useEffect(() => {
    const title = `${profile.fullName} — ${profile.title}`
    document.title = title

    const description =
      profile.tagline ??
      profile.bio ??
      `${profile.fullName}, ${profile.title}.`
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(personSchema(profile, data))
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [profile, data])

  return null
}

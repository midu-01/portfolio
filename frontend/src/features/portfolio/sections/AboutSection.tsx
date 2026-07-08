import { Mail, MapPin, Phone, GraduationCap } from 'lucide-react'
import type { ComponentType } from 'react'

import type { Portfolio, Profile } from '@/types/portfolio'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'

interface Fact {
  Icon: ComponentType<{ className?: string }>
  label: string
  value: string
  href?: string
}

/** Assembles the key-facts list from the profile + the most recent education. */
function buildFacts(profile: Profile, data: Portfolio): Fact[] {
  const facts: Fact[] = []
  if (profile.location) {
    facts.push({ Icon: MapPin, label: 'Based in', value: profile.location })
  }
  facts.push({
    Icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  })
  if (profile.phone) {
    facts.push({
      Icon: Phone,
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, '')}`,
    })
  }
  const edu = data.educations[0]
  if (edu) {
    facts.push({
      Icon: GraduationCap,
      label: 'Education',
      value: `${edu.degree}, ${edu.institution}`,
    })
  }
  return facts
}

/**
 * About: the bio paragraph alongside a compact key-facts panel. Two-column on
 * desktop, stacked on mobile. Renders nothing if there is no bio and no facts
 * worth showing.
 */
export function AboutSection({
  profile,
  data,
}: {
  profile: Profile
  data: Portfolio
}) {
  const facts = buildFacts(profile, data)

  if (!profile.bio && facts.length === 0) return null

  return (
    <Section id="about" bordered containerSize="wide">
      <SectionHeading eyebrow="About" title="A little about me" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        {profile.bio ? (
          <FadeIn>
            <p className="text-foreground/90 text-lg leading-relaxed text-pretty">
              {profile.bio}
            </p>
          </FadeIn>
        ) : (
          <div />
        )}

        {facts.length > 0 ? (
          <FadeIn delay={0.1}>
            <ul className="flex flex-col gap-5">
              {facts.map((fact) => (
                <li key={fact.label} className="flex items-start gap-3">
                  <fact.Icon className="text-primary mt-0.5 size-5 shrink-0" aria-hidden />
                  <div className="min-w-0">
                    <span className="text-muted-foreground block font-mono text-xs uppercase tracking-wider">
                      {fact.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium break-words">
                      {fact.href ? (
                        <a
                          href={fact.href}
                          className="hover:text-primary transition-colors"
                        >
                          {fact.value}
                        </a>
                      ) : (
                        fact.value
                      )}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </FadeIn>
        ) : null}
      </div>
    </Section>
  )
}

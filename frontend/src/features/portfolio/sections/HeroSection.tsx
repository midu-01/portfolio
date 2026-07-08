import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'

import type { Profile } from '@/types/portfolio'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Container } from '@/components/container'
import { resolveSocialLinks } from '@/features/portfolio/social-links'

const EASE = [0.22, 1, 0.36, 1] as const

/** Staggered container/child variants for the hero's entrance. */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

/**
 * Opening statement: name, title, tagline/bio lead, primary CTAs (View
 * Projects always; Download Resume only when a resume has been uploaded;
 * Contact), and social icon links. Everything degrades gracefully around null
 * fields. `resumeUrl` is the public download link, or null when none exists.
 */
export function HeroSection({
  profile,
  resumeUrl,
}: {
  profile: Profile
  resumeUrl: string | null
}) {
  const socials = resolveSocialLinks(profile.socialLinks)
  // Prefer the tagline as the lead; fall back to the bio's first sentence so
  // the hero is never empty even when tagline is unseeded.
  const lead =
    profile.tagline ??
    (profile.bio ? profile.bio.split('. ')[0].replace(/\.$/, '') + '.' : null)

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-20 pb-14 sm:pt-28 sm:pb-20"
    >
      {/* Soft terracotta wash behind the headline. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(60%_60%_at_50%_0%,var(--color-primary)/12%,transparent_70%)]"
      />
      <Container size="wide">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex max-w-3xl flex-col gap-6"
        >
          <motion.div variants={item}>
            <Badge variant="eyebrow">{profile.title}</Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            {profile.fullName}
          </motion.h1>

          {lead ? (
            <motion.p
              variants={item}
              className="text-muted-foreground max-w-xl text-lg leading-relaxed text-balance"
            >
              {lead}
            </motion.p>
          ) : null}

          {profile.location ? (
            <motion.div
              variants={item}
              className="text-muted-foreground flex items-center gap-2 text-sm"
            >
              <MapPin className="size-4" />
              <span>{profile.location}</span>
            </motion.div>
          ) : null}

          <motion.div
            variants={item}
            className="mt-2 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" asChild>
              <a href="#projects">
                View projects <ArrowRight />
              </a>
            </Button>
            {resumeUrl ? (
              <Button size="lg" variant="outline" asChild>
                <a href={resumeUrl}>
                  <Download /> Download resume
                </a>
              </Button>
            ) : null}
            <Button size="lg" variant="ghost" asChild>
              <a href="#contact">
                <Mail /> Contact
              </a>
            </Button>
          </motion.div>

          {socials.length > 0 ? (
            <motion.div
              variants={item}
              className="mt-1 flex flex-wrap items-center gap-1"
            >
              {socials.map(({ key, label, href, Icon }) => (
                <Button
                  key={key}
                  variant="ghost"
                  size="icon"
                  asChild
                  aria-label={label}
                  title={label}
                >
                  <a href={href} target="_blank" rel="noreferrer">
                    <Icon className="size-[1.15rem]" />
                  </a>
                </Button>
              ))}
            </motion.div>
          ) : null}
        </motion.div>
      </Container>
    </section>
  )
}

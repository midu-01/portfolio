import { ArrowUpRight, Star } from 'lucide-react'

import type { Project } from '@/types/portfolio'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'
// lucide v1 dropped brand marks; use the inline GitHub glyph for repo links.
import { GithubIcon as RepoIcon } from '@/components/social-icons'

function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.liveUrl || project.repoUrl)

  return (
    <Card
      className={cn(
        'group card-hover h-full gap-0 overflow-hidden',
        project.featured && 'ring-primary/30 ring-1'
      )}
    >
      {project.imageUrl ? (
        <div className="bg-muted aspect-video overflow-hidden border-b">
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : null}

      <CardHeader className="pt-6">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-lg text-balance">
            {project.title}
          </CardTitle>
          {project.featured ? (
            <Badge className="shrink-0 gap-1">
              <Star className="size-3 fill-current" /> Featured
            </Badge>
          ) : null}
        </div>
        {project.description ? (
          <CardDescription className="mt-2 leading-relaxed text-pretty">
            {project.description}
          </CardDescription>
        ) : null}
      </CardHeader>

      <CardContent className="mt-auto flex flex-col gap-4 pt-5">
        {project.techStack && project.techStack.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="muted" className="font-mono text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        ) : null}

        {hasLinks ? (
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-foreground hover:text-primary inline-flex items-center gap-1 font-medium transition-colors"
              >
                Live <ArrowUpRight className="size-4" />
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-medium transition-colors"
              >
                <RepoIcon className="size-4" /> Code
              </a>
            ) : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}

/**
 * Projects: a responsive card grid. Featured builds carry a terracotta ring
 * and a "Featured" badge. Live/repo links render only when present.
 */
export function ProjectsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null

  return (
    <Section id="projects" bordered containerSize="wide">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects"
        description="Things I've designed and built, end to end."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <FadeIn key={project.id} delay={(i % 3) * 0.06}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}

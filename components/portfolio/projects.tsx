import { ArrowUpRight, BarChart3, HeartPulse } from 'lucide-react'
import { projects } from '@/lib/portfolio-data'
import { GithubIcon } from './brand-icons'
import { Section, Tile } from './section'

const projectIcons = [BarChart3, HeartPulse]

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, i) => {
          const Icon = projectIcons[i % projectIcons.length]
          return (
            <Tile key={project.title} className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {`Project ${i + 1}`}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="text-sm font-medium text-primary">{project.subtitle}</p>
              </div>
              <p className="text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <GithubIcon className="size-4" />
                {'View on GitHub'}
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">{`(${project.title}, opens in new tab)`}</span>
              </a>
            </Tile>
          )
        })}
      </div>
    </Section>
  )
}

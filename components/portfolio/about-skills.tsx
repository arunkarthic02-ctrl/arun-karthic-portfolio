import { BarChart3, Database, Lightbulb, Wrench } from 'lucide-react'
import { about, education, highlights, skillGroups } from '@/lib/portfolio-data'
import { Section, Tile } from './section'

const skillIcons = [Database, BarChart3, Wrench, Lightbulb]

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Curious about data, focused on clarity">
      <div className="grid gap-4 md:grid-cols-3">
        <Tile className="flex flex-col gap-4 md:col-span-2">
          {about.map((p) => (
            <p key={p.slice(0, 20)} className="text-pretty leading-relaxed text-muted-foreground md:text-lg">
              {p}
            </p>
          ))}
        </Tile>
        <Tile className="flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">{'Career Interest'}</p>
            <p className="font-heading text-xl font-semibold">{education.interest}</p>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {highlights.map((h) => (
              <div key={h.label} className="flex flex-col gap-1 rounded-xl bg-secondary p-3 text-center">
                <dt className="text-xs text-muted-foreground">{h.label}</dt>
                <dd className="font-heading text-xl font-bold text-primary">{h.value}</dd>
              </div>
            ))}
          </dl>
        </Tile>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Technical Skills" title="Tools I work with">
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, i) => {
          const Icon = skillIcons[i % skillIcons.length]
          return (
            <Tile key={group.title} className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border bg-secondary px-3 py-1.5 text-sm text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Tile>
          )
        })}
      </div>
    </Section>
  )
}

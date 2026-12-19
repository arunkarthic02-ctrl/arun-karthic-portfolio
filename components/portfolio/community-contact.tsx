import { ArrowUpRight, Cloud, Mail, Trophy } from 'lucide-react'
import { community, profile } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon } from './brand-icons'
import { Section, Tile } from './section'

const communityIcons = [Cloud, Trophy]

export function Community() {
  return (
    <Section id="community" eyebrow="Community & Events" title="Learning beyond the classroom">
      <div className="grid gap-4 md:grid-cols-2">
        {community.map((item, i) => {
          const Icon = communityIcons[i % communityIcons.length]
          return (
            <Tile key={item.title} className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </Tile>
          )
        })}
      </div>
    </Section>
  )
}

const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: 'GitHub', value: 'arunkarthic02-ctrl', href: profile.github, Icon: GithubIcon, external: true },
  { label: 'LinkedIn', value: 'Arun Karthic', href: profile.linkedin, Icon: LinkedinIcon, external: true },
]

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's connect">
      <div className="grid gap-4 md:grid-cols-3">
        {contacts.map(({ label, value, href, Icon, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex flex-col gap-6 rounded-2xl border bg-card p-6 transition-colors hover:border-primary/40 md:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <ArrowUpRight
                className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="break-all font-semibold">{value}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-muted-foreground md:flex-row md:px-8">
        <p>{`© ${new Date().getFullYear()} ${profile.name}`}</p>
        <a href="#top" className="hover:text-foreground">
          {'Back to top'}
        </a>
      </div>
    </footer>
  )
}

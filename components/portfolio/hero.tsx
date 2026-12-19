'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Mail } from 'lucide-react'
import { education, profile } from '@/lib/portfolio-data'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './brand-icons'

function ProfilePhoto() {
  return (
    <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-3xl border-2 border-primary/40 bg-secondary shadow-2xl shadow-primary/10 md:max-w-sm">
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center font-heading text-6xl font-bold text-primary"
      >
        {'AK'}
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        fetchPriority="high"
        className="relative h-full w-full object-cover object-top"
      />
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col-reverse items-center justify-center gap-12 px-5 pb-16 pt-28 md:flex-row md:justify-between md:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-w-xl flex-col gap-6 text-center md:text-left"
      >
        <p className="inline-flex items-center justify-center gap-2 text-sm text-muted-foreground md:justify-start">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          {'Open to Data Analyst roles & internships'}
        </p>
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          {profile.name}
        </h1>
        <p className="text-xl font-medium text-primary md:text-2xl">{profile.role}</p>
        <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">
          {profile.tagline}
        </p>
        <p className="text-sm text-muted-foreground">
          {education.degree} {'·'} {education.college}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {'View Projects'}
            <ArrowDown className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            {'Contact Me'}
          </a>
        </div>

        <ul className="flex items-center justify-center gap-2 md:justify-start" aria-label="Social links">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex size-10 items-center justify-center rounded-xl border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Github className="size-5" />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex size-10 items-center justify-center rounded-xl border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Linkedin className="size-5" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="flex size-10 items-center justify-center rounded-xl border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Mail className="size-5" />
            </a>
          </li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full justify-center md:w-auto"
      >
        <ProfilePhoto />
      </motion.div>
    </section>
  )
}

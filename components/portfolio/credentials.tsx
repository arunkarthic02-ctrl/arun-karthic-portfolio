'use client'

import { Award, Briefcase, CalendarDays, Eye, GraduationCap } from 'lucide-react'
import { useCallback, useState } from 'react'
import { type Certificate, certificates, education, internship } from '@/lib/portfolio-data'
import { CertificateViewer } from './certificate-viewer'
import { Section, Tile } from './section'

export function Credentials() {
  const [active, setActive] = useState<Certificate | null>(null)
  const close = useCallback(() => setActive(null), [])
  const open = (id: string) => setActive(certificates.find((c) => c.id === id) ?? null)

  return (
    <>
      <Section id="experience" eyebrow="Internship Experience" title="Where I applied my skills">
        <Tile className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Briefcase className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold">{internship.position}</h3>
                <p className="font-medium text-primary">{internship.organization}</p>
                <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  {internship.period}
                </p>
              </div>
              <ul className="flex flex-col gap-2">
                {internship.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed text-muted-foreground">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <button
            type="button"
            onClick={() => open(internship.certificateId)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-secondary"
          >
            <Eye className="size-4" aria-hidden="true" />
            {'View Certificate'}
          </button>
        </Tile>
      </Section>

      <Section id="education" eyebrow="Education" title="Academic details">
        <div className="grid gap-4 md:grid-cols-4">
          <Tile className="flex gap-4 md:col-span-2 md:row-span-2">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <GraduationCap className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold">{education.degree}</h3>
              <p className="leading-relaxed text-muted-foreground">{education.college}</p>
              <p className="text-sm text-primary">{education.year}</p>
            </div>
          </Tile>
          {[
            { label: 'CGPA', value: education.cgpa },
            { label: 'Arrears', value: education.arrears },
            { label: 'Current Year', value: education.year },
            { label: 'Focus', value: education.interest },
          ].map((item) => (
            <Tile key={item.label} className="flex flex-col gap-1">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="font-heading text-2xl font-bold">{item.value}</p>
            </Tile>
          ))}
        </div>
      </Section>

      <Section id="certificates" eyebrow="Certificates" title="Certificates & learning">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert) => (
            <Tile key={cert.id} className="flex flex-col gap-5">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Award className="size-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-primary">{cert.organization}</p>
                <h3 className="text-pretty text-lg font-semibold leading-snug">{cert.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(cert)}
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Eye className="size-4" aria-hidden="true" />
                {'View Certificate'}
              </button>
            </Tile>
          ))}
        </div>
      </Section>

      <CertificateViewer certificate={active} onClose={close} />
    </>
  )
}

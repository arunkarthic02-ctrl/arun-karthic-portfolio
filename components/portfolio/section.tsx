'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string
  eyebrow: string
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24', className)}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-10"
      >
        <header className="flex flex-col gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="text-balance text-3xl font-semibold tracking-tight md:text-4xl"
          >
            {title}
          </h2>
        </header>
        {children}
      </motion.div>
    </section>
  )
}

export function Tile({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border bg-card p-6 transition-colors duration-300 hover:border-primary/30 md:p-8',
        className,
      )}
    >
      {children}
    </div>
  )
}

'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, FileWarning, Minus, Plus, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Certificate } from '@/lib/portfolio-data'

function isImage(file: string) {
  return /\.(png|jpe?g|webp|gif|avif)$/i.test(file)
}

export function CertificateViewer({
  certificate,
  onClose,
}: {
  certificate: Certificate | null
  onClose: () => void
}) {
  const [zoom, setZoom] = useState(1)
  const [missing, setMissing] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!certificate) return
    setZoom(1)
    setMissing(false)
    closeRef.current?.focus()

    let cancelled = false
    fetch(certificate.file, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled && !res.ok) setMissing(true)
      })
      .catch(() => {
        if (!cancelled) setMissing(true)
      })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      cancelled = true
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [certificate, onClose])

  const image = certificate ? isImage(certificate.file) : false

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 p-3 backdrop-blur-sm md:p-8"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border bg-card"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 md:px-6">
              <div className="flex min-w-0 flex-col">
                <h3 id="cert-title" className="truncate font-semibold">
                  {certificate.title}
                </h3>
                <p className="text-sm text-muted-foreground">{certificate.organization}</p>
              </div>
              <div className="flex items-center gap-2">
                {image && !missing && (
                  <>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                      aria-label="Zoom out"
                      className="rounded-lg border p-2 hover:bg-secondary"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-12 text-center text-sm tabular-nums text-muted-foreground">
                      {`${Math.round(zoom * 100)}%`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
                      aria-label="Zoom in"
                      className="rounded-lg border p-2 hover:bg-secondary"
                    >
                      <Plus className="size-4" />
                    </button>
                  </>
                )}
                {!missing && (
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-secondary"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    {'Open original'}
                  </a>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate viewer"
                  className="rounded-lg bg-primary p-2 text-primary-foreground hover:opacity-90"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-background">
              {missing ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <FileWarning className="size-10 text-primary" aria-hidden="true" />
                  <p className="font-semibold">{'Certificate file not uploaded yet'}</p>
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    {`Add the file at public${certificate.file} and it will appear here.`}
                  </p>
                </div>
              ) : image ? (
                <div className="flex min-h-full items-start justify-center p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={certificate.file}
                    alt={`${certificate.title} certificate from ${certificate.organization}`}
                    style={{ width: `${zoom * 100}%` }}
                    className="max-w-none rounded-lg transition-[width] duration-200"
                  />
                </div>
              ) : (
                <iframe
                  src={`${certificate.file}#view=FitH`}
                  title={`${certificate.title} certificate`}
                  className="h-full w-full"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

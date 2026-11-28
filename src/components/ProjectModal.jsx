import { useEffect, useRef } from 'react'
import { X, ArrowUpRight, CheckCircle2, Code2, ExternalLink, Globe } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!project) return

    const previouslyFocusedElement = document.activeElement
    const previousBodyOverflow = document.body.style.overflow
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return

      const focusableElements = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (!focusableElements?.length) {
        e.preventDefault()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault()
        lastElement.focus()
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault()
        firstElement.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    dialogRef.current?.querySelector('button')?.focus()

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocusedElement instanceof HTMLElement && previouslyFocusedElement.isConnected) {
        previouslyFocusedElement.focus({ preventScroll: true })
      }
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      ref={dialogRef}
      className="project-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-charcoal/55 p-3 backdrop-blur-xs transition-opacity duration-300 sm:p-6 md:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="project-modal-panel relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto border border-line bg-white p-5 text-charcoal sm:p-8 md:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-line text-charcoal/70 transition-colors hover:border-copper hover:bg-beige hover:text-charcoal sm:right-6 sm:top-6"
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>

        <div className="mb-6 flex items-center gap-3 pr-12">
          <span className="h-px w-7 bg-copper" />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-charcoal/65">Concept exploration</span>
        </div>

        <h3 id="modal-title" className="mb-2 font-editorial text-4xl font-medium italic leading-none tracking-[-0.045em] sm:text-5xl md:text-6xl">
          {project.name}
        </h3>
        <p className="mb-6 font-mono text-[9px] uppercase tracking-[0.16em] text-charcoal/60 sm:text-[10px]">
          {project.category}
        </p>

        <div className="project-live-preview mb-8 overflow-hidden border border-line bg-[#F4F2EE]">
          <div className="flex min-h-11 items-center gap-3 border-b border-line bg-[#F8F7F4] px-3 sm:px-4">
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D9A49A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D9C69A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#A8B99F]" />
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-2 border border-line bg-white px-3 py-1.5">
              <Globe size={12} className="shrink-0 text-charcoal/45" />
              <span className="truncate font-mono text-[9px] tracking-wide text-charcoal/60">
                {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </span>
            </div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name} live website in a new tab`}
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-line text-charcoal/65 transition-colors hover:border-copper hover:text-copper"
            >
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="relative h-[390px] bg-white sm:h-[520px] lg:h-[580px]">
            <iframe
              key={project.id}
              src={project.liveUrl}
              title={`${project.name} live website preview`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full border-0 bg-white"
            />
          </div>
          <div className="flex flex-col gap-2 border-t border-line bg-[#F8F7F4] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
            <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-charcoal/50">
              Interactive live website preview
            </span>
            <span className="text-[9px] text-charcoal/50">
              Some external features may open in a new tab
            </span>
          </div>
        </div>

        <div className="space-y-6 text-charcoal/80 leading-relaxed font-body">
          <div>
            <h4 className="mb-2 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-bronze">
              Overview
            </h4>
            <p className="max-w-[65ch] text-base leading-[1.8] text-charcoal sm:text-lg">
              {project.description}
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-bronze">
              Design &amp; Architecture Focus
            </h4>
            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {project.specs?.map((spec, i) => (
                <li key={i} className="flex items-start gap-3 border-t border-charcoal/12 py-3 text-sm leading-relaxed">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-olive" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-14 items-center justify-between border border-line px-4 py-3 transition-colors hover:border-copper hover:bg-beige/50"
            >
              <span className="flex items-center gap-3">
                <Code2 size={17} className="text-charcoal/75" />
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal">View Source Code</span>
                  <span className="mt-1 block text-[9px] text-charcoal/50">GitHub Repository</span>
                </span>
              </span>
              <ArrowUpRight size={15} className="text-charcoal/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-14 items-center justify-between border border-charcoal bg-charcoal px-4 py-3 text-white transition-colors hover:border-copper hover:bg-copper"
            >
              <span className="flex items-center gap-3">
                <Globe size={17} />
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em]">Open Full Website</span>
                  <span className="mt-1 block text-[9px] text-white/65">Live deployment</span>
                </span>
              </span>
              <ExternalLink size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="pt-6 border-t border-line">
            <h4 className="mb-2 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-charcoal/60">
              Authenticity Disclaimer
            </h4>
            <p className="max-w-[80ch] text-xs leading-[1.75] text-charcoal/65">
              This is an independent concept exploration developed by SYSCRAFT to demonstrate digital design, creative direction, and frontend engineering principles. No client affiliation or endorsement is implied.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <button
            onClick={onClose}
            className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 transition-colors hover:text-charcoal"
          >
            Close Details
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              onClose()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'auto' })
            }}
            className="inline-flex min-h-12 items-center gap-3 bg-charcoal px-5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-copper"
          >
            Discuss a Similar Project
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}

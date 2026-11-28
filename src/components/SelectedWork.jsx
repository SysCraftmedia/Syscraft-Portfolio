import { useCallback, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useFadeIn } from '../hooks'
import ProjectModal from './ProjectModal'
import atelierLumenImage from '../assets/atleur_lumen.jpg'
import BunTheoryImage from '../assets/bun_theory.jpeg'

const projects = [
  {
    id: 'noir',
    name: 'NOIR',
    liveUrl: 'https://noir-finedining.vercel.app/',
    githubUrl: 'https://github.com/SysCraftmedia/NOIR_Restaurant',
    category: 'Restaurant / Fine Dining',
    description:
      'An elegant digital experience for a premium fine-dining restaurant.',
    image: '/projects/noir-preview-optimized.jpg',
    imageFit: 'cover',
    bgColor: '#171717',
    textColor: '#171717',
    specs: [
      'Atmospheric dark-mode editorial layout',
      'Interactive culinary tasting & menu system',
      'Table reservation workflow architecture',
      'Performance-optimized visual assets',
    ],
  },
  {
    id: 'bun-theory',
    name: 'BUN THEORY',
    liveUrl: 'https://bun-theory-coral.vercel.app/',
    githubUrl: 'https://github.com/SysCraftmedia/BunTheory',
    category: 'Restaurant / Fast Food',
    description:
      'A bold and engaging online ordering experience for a modern burger brand.',
    image: BunTheoryImage,
    imageFit: 'contain',
    bgColor: '#F1F0EC',
    textColor: '#171717',
    specs: [
      'Punchy typography and vibrant art direction',
      'Frictionless mobile ordering flow',
      'Interactive item customization & cart',
      'High-conversion promo components',
    ],
  },
  {
    id: 'atelier-lumen',
    name: 'ATELIER LUMEN',
    liveUrl: 'https://atleur-lumen.vercel.app/',
    githubUrl: 'https://github.com/SysCraftmedia/Atleur_Lumen',
    category: 'Architecture / Interior Design',
    description:
      'A refined visual identity and digital experience for a contemporary design studio.',
    image: atelierLumenImage,
    imageFit: 'contain',
    bgColor: '#F1F0EC',
    textColor: '#171717',
    isArchitecturalGraphic: true,
    specs: [
      'Swiss minimalist grid system & strict geometry',
      'Spacious editorial project catalog',
      'Curated architectural elevation previews',
      'Monochrome typography hierarchy',
    ],
  },
]

function ProjectGraphic({ project }) {
  if (project.isArchitecturalGraphic) {
    return (
      <div className="project-graphic-architecture absolute inset-0 flex flex-col justify-between overflow-hidden p-6 text-charcoal sm:p-8">
        <div className="pointer-events-none absolute inset-0 grid grid-cols-6 grid-rows-4 border border-charcoal/10 opacity-30">
          <div className="border-r border-charcoal/10" />
          <div className="border-r border-charcoal/10" />
          <div className="border-r border-charcoal/10" />
          <div className="border-r border-charcoal/10" />
          <div className="border-r border-charcoal/10" />
          <div />
        </div>

        <span
          aria-hidden="true"
          className="project-watermark project-watermark-light font-editorial"
        >
          A.
        </span>

        <div className="z-10 flex items-start justify-between">
          <span className="font-mono text-[11px] tracking-widest text-warmgrey">
            SPEC // ARCH-01
          </span>

          <span className="bg-white px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-copper">
            Concept
          </span>
        </div>

        <div className="project-architecture-title z-10 my-auto text-center">
          <span className="block font-editorial text-[clamp(2rem,4vw,4rem)] font-medium italic tracking-tight transition-transform duration-500 group-hover:translate-x-1">
            ATELIER LUMEN
          </span>

          <span className="mt-3 block text-[10px] uppercase tracking-[0.25em] text-warmgrey sm:text-xs">
            Architecture &amp; Spatial Form
          </span>
        </div>

        <div className="z-10 flex items-end justify-between border-t border-charcoal/10 pt-4 font-mono text-[11px] text-warmgrey">
          <span>SCALE 1:100</span>
          <span>EDITORIAL IDENTITY</span>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
      <span
        className="font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-tight transition-transform duration-500 group-hover:scale-105"
        style={{ color: project.textColor }}
      >
        {project.name}
      </span>

      <span
        className="mt-3 text-xs uppercase tracking-[0.15em] opacity-50"
        style={{ color: project.textColor }}
      >
        Concept Project
      </span>
    </div>
  )
}

const projectCardLayout = [
  'md:col-span-2 lg:col-span-7',
  'md:col-span-1 lg:col-span-5 lg:mt-16',
  'md:col-span-1 lg:col-start-3 lg:col-span-8',
]

const projectPreviewShape = [
  'aspect-[1.12] md:aspect-[1.8] lg:aspect-[1.12]',
  'aspect-[16/9]',
  'aspect-[16/9]',
]

function ProjectCard({ project, index, onSelect }) {
  const [ref, isVisible] = useFadeIn(0.1)

  const isPhotograph = project.imageFit === 'cover'

  return (
    <div
      ref={ref}
      className={`group project-card project-card-${project.id} fade-in-up ${
        isVisible ? 'visible' : ''
      } ${projectCardLayout[index]}`}
    >
      <button
        type="button"
        aria-label={`View ${project.name} project details`}
        onClick={() => onSelect(project)}
        className={`project-preview relative mb-6 block w-full overflow-hidden border border-charcoal/10 text-left ${projectPreviewShape[index]}`}
        style={{ backgroundColor: project.bgColor }}
      >
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`${project.name} — ${project.category} (Concept Project)`}
              className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out ${
                isPhotograph
                  ? 'object-cover group-hover:scale-[1.025]'
                  : 'object-contain'
              }`}
              loading="lazy"
              draggable="false"
            />

            <span className="absolute left-4 top-4 border border-charcoal/10 bg-white/95 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-charcoal sm:left-5 sm:top-5">
              Concept Project
            </span>
          </>
        ) : (
          <ProjectGraphic project={project} />
        )}

        <span
          className={`project-preview-index absolute bottom-4 right-4 font-mono text-[10px] tracking-[0.18em] sm:bottom-5 sm:right-5 ${
            isPhotograph ? 'text-white/90' : 'text-charcoal/70'
          }`}
        >
          SYS / {String(index + 1).padStart(2, '0')}
        </span>
      </button>

      <div className="project-card-copy">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-taupe">
              {String(index + 1).padStart(2, '0')} / {project.category}
            </p>

            <h3 className="font-editorial text-3xl font-medium leading-tight tracking-[-0.035em] text-charcoal transition-colors duration-200 group-hover:text-copper sm:text-4xl">
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`View ${project.name} project details`}
            className="project-open-button mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/15 text-charcoal transition-colors duration-200 hover:border-copper hover:bg-copper hover:text-white"
          >
            <ArrowUpRight size={17} />
          </button>
        </div>

        <p className="mt-4 max-w-[42ch] text-sm leading-[1.75] text-charcoal/70 sm:text-base">
          {project.description}
        </p>

        <div className="mt-5 border-t border-charcoal/10 pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-copper transition-colors duration-200 hover:text-charcoal"
          >
            View Project
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function SelectedWork() {
  const [ref, isVisible] = useFadeIn(0.1)
  const [selectedProject, setSelectedProject] = useState(null)
  const closeProject = useCallback(() => setSelectedProject(null), [])

  return (
    <section
      id="work"
      className="work-section bg-offwhite py-24 text-charcoal md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div
          ref={ref}
          className={`work-heading mb-16 fade-in-up ${
            isVisible ? 'visible' : ''
          } md:mb-24`}
        >
          <div>
            <p className="editorial-kicker mb-5 text-xs font-medium uppercase tracking-[0.2em] text-copper">
              Selected projects / 2026
            </p>

            <h2 className="font-heading text-[clamp(3rem,6vw,5.75rem)] font-medium leading-[0.96] tracking-[-0.06em]">
              Selected{' '}
              <span className="font-editorial font-medium text-copper">
                Work
              </span>
            </h2>
          </div>

          <p className="max-w-[340px] pb-1 text-sm leading-[1.8] text-warmgrey md:text-base">
            A selection of digital experiences we've designed and developed.
          </p>
        </div>

        <div className="project-grid grid grid-cols-1 gap-y-14 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-20">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-charcoal/10 pt-6 text-[10px] uppercase tracking-[0.13em] text-warmgrey sm:flex-row sm:items-center sm:justify-between md:mt-24">
          <span>
            All work shown is an independent concept project created to
            demonstrate studio capabilities.
          </span>

          <span className="font-mono text-copper">
            Concept work / no client affiliation
          </span>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={closeProject}
      />
    </section>
  )
}
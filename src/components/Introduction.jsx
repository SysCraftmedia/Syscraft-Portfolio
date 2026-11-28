import { useFadeIn } from '../hooks'

const principles = [
  {
    number: '01',
    title: 'Thoughtful Design',
    description: 'Every design decision is intentional — rooted in understanding the brand, audience, and purpose.',
  },
  {
    number: '02',
    title: 'Purposeful Development',
    description: 'Clean, performant code that serves the design and delivers a seamless user experience.',
  },
  {
    number: '03',
    title: 'Business-Focused Solutions',
    description: 'Digital experiences built around real business goals, not trends or decoration.',
  },
]

function PrincipleCard({ principle }) {
  const [ref, isVisible] = useFadeIn(0.15)

  return (
    <div ref={ref} className={`intro-principle fade-in-up ${isVisible ? 'visible' : ''}`}>
      <span className="mb-6 block font-editorial text-4xl italic leading-none text-bronze">{principle.number}</span>
      <h3 className="mb-3 font-heading text-lg font-medium sm:text-xl">{principle.title}</h3>
      <p className="max-w-[34ch] text-sm leading-[1.8] text-charcoal/70 sm:text-base">{principle.description}</p>
    </div>
  )
}

export default function Introduction() {
  const [ref, isVisible] = useFadeIn(0.1)

  return (
    <section id="intro" className="studio-intro-section bg-beige py-24 text-charcoal md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-14 h-px w-full bg-charcoal/15 md:mb-20" />
        <div className="intro-main grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-16">
          <div ref={ref} className={`fade-in-up ${isVisible ? 'visible' : ''}`}>
            <p className="editorial-kicker mb-6 text-xs font-medium uppercase tracking-[0.2em] text-charcoal/70">A considered approach</p>
            <h2 className="max-w-[17ch] font-heading text-[clamp(2.8rem,5.7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.06em]">
              Good digital experiences are <span className="font-editorial font-medium text-bronze">never accidental.</span>
            </h2>
          </div>
          <p className="max-w-[38ch] border-l border-bronze/45 pl-5 text-base leading-[1.85] text-charcoal/70 sm:pl-7 sm:text-lg lg:mb-2">
            We combine thoughtful design and purposeful development to help businesses build a stronger digital presence.
          </p>
        </div>

        <div className="intro-principles mt-16 grid grid-cols-1 gap-10 border-t border-charcoal/15 pt-8 md:mt-24 md:grid-cols-3 md:gap-8 lg:gap-14">
          {principles.map((p) => (
            <PrincipleCard key={p.number} principle={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

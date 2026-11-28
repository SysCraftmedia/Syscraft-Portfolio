import { useFadeIn } from '../hooks'

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, goals, audience, and requirements.',
  },
  {
    number: '02',
    title: 'Define',
    description: 'Plan the structure, visual direction, and user experience.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Transform the approved design into a functional website.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Test, refine, and launch the final experience.',
  },
]

function StepCard({ step }) {
  const [ref, isVisible] = useFadeIn(0.15)

  return (
    <div ref={ref} className={`approach-step fade-in-up ${isVisible ? 'visible' : ''}`}>
      <span className="approach-step-number mb-7 block font-editorial text-[3.25rem] leading-none tracking-[-0.06em] text-charcoal/35 md:mb-9 md:text-[4.25rem]">
        {step.number}
      </span>
      <h3 className="mb-3 font-heading text-xl font-medium tracking-[-0.025em] text-charcoal md:text-2xl">{step.title}</h3>
      <p className="max-w-[30ch] text-sm leading-[1.8] text-charcoal/70 md:text-base">{step.description}</p>
    </div>
  )
}

export default function Approach() {
  const [ref, isVisible] = useFadeIn(0.1)

  return (
    <section id="approach" className="approach-section bg-offwhite py-24 text-charcoal md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-16 h-px w-full bg-charcoal/10 md:mb-20" />
        <div ref={ref} className={`approach-heading fade-in-up ${isVisible ? 'visible' : ''} mb-16 md:mb-24`}>
          <div>
            <p className="editorial-kicker mb-5 text-xs font-medium uppercase tracking-[0.2em] text-copper">Our process</p>
            <h2 className="max-w-[14ch] font-heading text-[clamp(2.8rem,5.6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.06em]">
              From idea to <span className="font-editorial font-medium text-copper">digital experience.</span>
            </h2>
          </div>
          <p className="max-w-[30ch] border-l border-charcoal/15 pl-5 text-sm leading-[1.8] text-charcoal/70 sm:pl-7 sm:text-base">
            A clear sequence from understanding the brief through to a tested launch.
          </p>
        </div>

        <div className="approach-steps grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4 lg:gap-x-10">
          {steps.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  )
}

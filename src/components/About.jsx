import { useFadeIn } from '../hooks'

export default function About() {
  const [ref, isVisible] = useFadeIn(0.1)
  const [ref2, isVisible2] = useFadeIn(0.15)

  return (
    <section id="about" className="about-section bg-beige py-24 text-charcoal md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-14 flex items-center justify-between border-t border-charcoal/15 pt-5 md:mb-20">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-charcoal/60 sm:text-[10px]">Studio profile</p>
          <span className="font-mono text-[9px] tracking-[0.16em] text-bronze sm:text-[10px]">SYS / 01</span>
        </div>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div ref={ref} className={`fade-in-up ${isVisible ? 'visible' : ''}`}>
            <p className="editorial-kicker mb-6 text-xs font-medium uppercase tracking-[0.2em] text-charcoal/70">About SYSCRAFT</p>
            <h2 className="max-w-[12ch] font-heading text-[clamp(3rem,6vw,5.75rem)] font-medium leading-[0.94] tracking-[-0.065em]">
              An independent studio. <span className="font-editorial font-medium text-bronze">Thoughtful work.</span> Clear purpose.
            </h2>
          </div>

          <div ref={ref2} className={`fade-in-up ${isVisible2 ? 'visible' : ''} lg:pt-14`}>
            <p className="mb-12 max-w-[52ch] text-lg leading-[1.85] text-charcoal/75 md:text-xl">
              SYSCRAFT is an independent digital studio focused on creating thoughtful websites and digital experiences. We bring design and development together to help businesses communicate better and build their online presence.
            </p>
            <div className="about-facts grid grid-cols-1 border-t border-charcoal/20 sm:grid-cols-3">
              <div className="border-b border-charcoal/15 py-4 sm:border-b-0 sm:py-5 sm:pr-4">
                <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.18em] text-bronze">Focus</span>
                <span className="text-sm leading-relaxed text-charcoal/80">Design &amp; Development</span>
              </div>
              <div className="border-b border-charcoal/15 py-4 sm:border-b-0 sm:px-4 sm:py-5">
                <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.18em] text-bronze">Based in</span>
                <span className="text-sm leading-relaxed text-charcoal/80">Pakistan</span>
              </div>
              <div className="py-4 sm:py-5 sm:pl-4">
                <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.18em] text-bronze">Type</span>
                <span className="text-sm leading-relaxed text-charcoal/80">Independent Studio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

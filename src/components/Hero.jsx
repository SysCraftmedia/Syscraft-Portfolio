import { useFadeIn } from '../hooks'
import syscraftLogo from '../assets/logo.png'

export default function Hero() {
  const [ref, isVisible] = useFadeIn(0.1)

  return (
    <section
      id="home"
      ref={ref}
      className="hero-luxury relative flex min-h-screen items-center bg-offwhite pt-20 text-charcoal md:pt-24"
    >
      <div className="hero-layout mx-auto grid w-full max-w-[1440px] items-center gap-14 px-6 py-20 sm:px-10 md:gap-16 md:py-24 lg:grid-cols-[1.18fr_0.82fr] lg:px-16 lg:py-20">

        {/* Hero Content */}
        <div className="hero-copy-column relative z-10">
          <div className={`fade-in-up ${isVisible ? 'visible' : ''}`}>
            <p className="editorial-kicker mb-8 text-xs font-medium uppercase tracking-[0.2em] text-taupe md:mb-10">
              Independent Digital Studio
              <span className="px-1 text-copper">/</span>
              Pakistan
            </p>
          </div>

          <div
            className={`fade-in-up ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '100ms' }}
          >
            <h1 className="hero-copy mb-8 max-w-[12ch] font-heading text-[clamp(3.5rem,8.2vw,7.2rem)] font-medium leading-[0.94] tracking-[-0.055em] lg:mb-9">
              Thoughtful digital experiences
              <span className="mt-1 block font-normal">
                with clarity and <span className="text-copper">purpose.</span>
              </span>
            </h1>
          </div>

          <div
            className={`fade-in-up ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '200ms' }}
          >
            <p className="mb-9 max-w-[410px] font-body text-base leading-[1.8] text-warmgrey md:mb-11 md:text-lg">
              Independent design and development for businesses ready to make a clearer impression online.
            </p>
          </div>

          <div
            className={`fade-in-up flex flex-col gap-3 ${isVisible ? 'visible' : ''} sm:flex-row sm:items-center`}
            style={{ transitionDelay: '300ms' }}
          >
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="hero-primary-cta inline-flex min-h-14 items-center justify-center bg-charcoal px-7 font-body text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:bg-copper"
            >
              View Our Work
              <span aria-hidden="true" className="ml-8 text-lg">↗</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex min-h-14 items-center justify-center border border-charcoal/20 px-7 font-body text-xs font-medium uppercase tracking-[0.1em] text-charcoal transition-colors duration-200 hover:border-copper hover:text-copper"
            >
              Start a Project
            </a>
          </div>
        </div>

        {/* SYSCRAFT Brand Visual */}
        <figure
          className={`hero-art fade-in-up ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '180ms' }}
        >
          <div className="relative ml-auto flex aspect-[0.9] w-full max-w-[430px] flex-col items-center justify-center overflow-hidden border border-charcoal/10 bg-[#F1F0EC] px-8">

            <span className="absolute left-6 top-6 font-mono text-[9px] uppercase tracking-[0.2em] text-warmgrey">
              Independent Studio
            </span>

            <span className="absolute right-6 top-6 font-mono text-[9px] text-copper">
              SC / 01
            </span>

            <img
              src={syscraftLogo}
              alt="SYSCRAFT Digital Studio"
              className="relative z-10 h-auto w-full max-w-[280px] object-contain"
              width="280"
              height="280"
            />

            <div className="absolute bottom-7 left-6 right-6 flex items-center justify-between border-t border-charcoal/15 pt-5">
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-warmgrey">
                Design & Development
              </span>
              <span className="font-mono text-[10px] tracking-widest text-copper">
                EST. 2026
              </span>
            </div>
          </div>
        </figure>

      </div>
    </section>
  )
}
import { useFadeIn } from '../hooks'

/**
 * Reusable section wrapper with fade-in animation support.
 */
export default function SectionWrapper({ id, className = '', children, dark = false }) {
  const [ref, isVisible] = useFadeIn(0.1)

  return (
    <section
      id={id}
      ref={ref}
      className={`fade-in-up ${isVisible ? 'visible' : ''} ${dark ? 'bg-offwhite text-charcoal' : 'bg-beige text-charcoal'} ${className}`}
    >
      {children}
    </section>
  )
}

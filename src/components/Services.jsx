import { useFadeIn } from '../hooks'

const services = [
  {
    number: '01',
    title: 'Website Design',
    description: 'Custom website experiences designed around brand identity and user needs.',
  },
  {
    number: '02',
    title: 'Website Development',
    description: 'Responsive, functional, and performance-conscious websites.',
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description: 'Thoughtful interfaces that make digital experiences intuitive and easy to use.',
  },
  {
    number: '04',
    title: 'Digital Experiences',
    description: 'Purposeful digital solutions that help businesses improve their online presence.',
  },
]

function ServiceItem({ service, isFirst, isLast }) {
  const [ref, isVisible] = useFadeIn(0.15)

  return (
    <div
      ref={ref}
      className={`service-row group fade-in-up ${isVisible ? 'visible' : ''} grid grid-cols-[3rem_1fr] items-start gap-x-4 gap-y-3 py-7 md:grid-cols-[5.5rem_1.1fr_0.9fr] md:items-baseline md:gap-8 md:py-9 ${
        !isLast ? 'border-b border-charcoal/15' : ''
      } ${isFirst ? 'border-t border-charcoal/15' : ''}`}
    >
      <span className="service-number font-editorial text-2xl italic leading-none text-bronze md:text-3xl">{service.number}</span>
      <h3 className="font-heading text-xl font-medium leading-tight tracking-[-0.035em] text-charcoal transition-colors duration-300 group-hover:text-bronze md:text-2xl lg:text-3xl">
        {service.title}
      </h3>
      <p className="col-start-2 max-w-[43ch] text-sm leading-[1.8] text-charcoal/70 md:col-start-auto md:text-base">
        {service.description}
      </p>
    </div>
  )
}

export default function Services() {
  const [ref, isVisible] = useFadeIn(0.1)

  return (
    <section id="services" className="services-section bg-beige py-24 text-charcoal md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div ref={ref} className={`services-heading fade-in-up ${isVisible ? 'visible' : ''} mb-14 md:mb-20`}>
          <div>
            <p className="editorial-kicker mb-5 text-xs font-medium uppercase tracking-[0.2em] text-charcoal/70">What we do</p>
            <h2 className="max-w-[12ch] font-heading text-[clamp(2.8rem,5.6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.06em]">
            What we bring to the table.
            </h2>
          </div>
          <p className="max-w-[26ch] pb-1 font-mono text-[10px] uppercase leading-[1.8] tracking-[0.18em] text-charcoal/60 md:text-xs">
            04 / Areas of practice<br />
            Design · Development · Experience
          </p>
        </div>

        <div className="services-list">
          {services.map((service, i) => (
            <ServiceItem
              key={service.number}
              service={service}
              isFirst={i === 0}
              isLast={i === services.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

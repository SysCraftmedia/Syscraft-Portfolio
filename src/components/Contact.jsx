import { useFadeIn } from '../hooks'
import { MessageCircle, Mail, ArrowUpRight } from 'lucide-react'
import { siteLinks } from '../config/siteLinks'
function BrandIcon({ name }) {
  if (name === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    )
  }

  if (name === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.6-.2-2.4-.2-2.4 0-4.1 1.5-4.1 4.3v2.2H7.6V13h2.7v8h3.2Z" />
      </svg>
    )
  }

  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM3.6 8.8h3.2V20H3.6V8.8Zm5.2 0h3.1v1.5h.1a3.4 3.4 0 0 1 3.1-1.7c3.3 0 3.9 2.2 3.9 5V20h-3.2v-5.7c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V20H8.8V8.8Z" />
      </svg>
    )
  }

  return null
}

const socialLinks = [
  {
    name: 'WhatsApp',
    description: 'Start a direct conversation with our studio.',
    href: siteLinks.whatsapp,
    icon: MessageCircle,
    primary: true,
  },
  {
    name: 'Instagram',
    description: 'Explore our creative work and updates.',
    href: siteLinks.instagram,
    brandIcon: true,
  },
  {
    name: 'Facebook',
    description: 'Follow our studio and latest updates.',
    href: siteLinks.facebook,
    brandIcon: true,
  },
  {
    name: 'LinkedIn',
    description: 'Connect with us professionally.',
    href: siteLinks.linkedin,
    brandIcon: true,
  },
{
  name: 'Email',
  description: 'Send us an enquiry directly.',
  href: `https://mail.google.com/mail/?view=cm&fs=1&to=${siteLinks.email}`,
  icon: Mail,
},
]
export default function Contact() {
  const [infoRef, infoVisible] = useFadeIn(0.1)
  const [linksRef, linksVisible] = useFadeIn(0.1)

  const availableLinks = socialLinks.filter((link) => link.href)

  return (
    <section
      id="contact"
      className="contact-section relative overflow-hidden bg-offwhite py-24 text-charcoal md:py-32 lg:py-40"
    >
      <div className="contact-inner relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

        <div className="mb-14 h-px w-full bg-charcoal/10 md:mb-20" />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          {/* Contact Introduction */}
          <div
            ref={infoRef}
            className={`contact-intro fade-in-up ${
              infoVisible ? 'visible' : ''
            }`}
          >
            <p className="editorial-kicker mb-6 text-xs font-medium uppercase tracking-[0.2em] text-copper">
              Start a conversation
            </p>

            <h2 className="mb-6 max-w-[12ch] font-heading text-[clamp(3rem,6vw,5.75rem)] font-medium leading-[0.94] tracking-[-0.065em]">
              Let's build something{' '}
              <span className="font-editorial font-medium text-copper">
                meaningful.
              </span>
            </h2>

            <p className="mb-10 max-w-[38ch] text-base leading-[1.85] text-warmgrey md:text-lg">
              Have an idea, a project, or simply want to connect?
              We'd love to hear from you.
            </p>

            <div className="border-t border-charcoal/10 pt-5">
              <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-warmgrey">
                Based in
              </p>

              <p className="font-editorial text-2xl text-charcoal">
                Karachi, Pakistan
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div
            ref={linksRef}
            className={`contact-social-panel fade-in-up ${
              linksVisible ? 'visible' : ''
            }`}
          >
            <div className="mb-8 flex items-center justify-between border-b border-charcoal/10 pb-5">
              <p className="font-heading text-xs font-medium uppercase tracking-[0.16em] text-charcoal">
                Connect with us
              </p>

              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-warmgrey">
                Social / Contact
              </span>
            </div>

            <div className="flex flex-col">
              {availableLinks.map((link) => {
                const Icon = link.icon

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between gap-5 border-b border-charcoal/10 py-6 transition-colors duration-200 hover:border-copper ${
                      link.primary ? 'bg-[#F1F0EC] px-5' : ''
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center border transition-all duration-300 ${
                          link.primary
                            ? 'border-copper bg-copper text-white'
                            : 'border-charcoal/15 text-charcoal group-hover:border-copper group-hover:text-copper'
                        }`}
                      >
                     {link.brandIcon ? (
  <BrandIcon name={link.name} />
) : (
  <Icon size={19} strokeWidth={1.6} />
)}
                      </span>

                      <div>
                        <h3 className="font-editorial text-2xl font-medium text-charcoal transition-colors group-hover:text-copper">
                          {link.name}
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-warmgrey sm:text-sm">
                          {link.description}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="shrink-0 text-warmgrey transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-copper"
                    />
                  </a>
                )
              })}
            </div>

            {availableLinks.length === 0 && (
              <p className="py-8 text-sm text-warmgrey">
                Contact links will be available soon.
              </p>
            )}
          </div>

        </div>

        {/* Footer Line */}
        <div className="mt-20 flex flex-col gap-3 border-t border-charcoal/10 pt-6 text-[10px] uppercase tracking-[0.13em] text-warmgrey sm:flex-row sm:items-center sm:justify-between">
          <span>Have an idea? Let's make it happen.</span>
          <span className="font-mono text-copper">
            SYSCRAFT / 2026
          </span>
        </div>

      </div>
    </section>
  )
}

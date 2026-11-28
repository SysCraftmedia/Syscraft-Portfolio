import { useFadeIn } from '../hooks'
import { siteLinks } from '../config/siteLinks'
import logo from '../assets/logo.png'

const footerNav = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const footerServices = [
  'Website Design',
  'Website Development',
  'UI/UX Design',
  'Digital Experiences',
]

const socialLinks = [
  { label: 'Instagram', href: siteLinks.instagram },
  { label: 'LinkedIn', href: siteLinks.linkedin },
  { label: 'WhatsApp', href: siteLinks.whatsapp },
]

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const [ref, isVisible] = useFadeIn(0.1)

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'auto' })
  }

  return (
    <footer className="site-footer bg-beige text-charcoal">
      <div
        ref={ref}
        className={`fade-in-up ${isVisible ? 'visible' : ''} footer-inner mx-auto max-w-[1440px] px-6 py-14 sm:px-10 md:py-20 lg:px-16`}
      >
        <div className="mb-12 h-px w-full bg-charcoal/10 md:mb-16" />
        <div className="footer-grid mb-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mb-20 lg:grid-cols-[1.35fr_0.8fr_1fr_0.9fr] lg:gap-10">
          <div className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="footer-wordmark mb-5 inline-flex"
            >
              <img src={logo} alt="SYSCRAFT" className="h-20 w-20 object-contain" width="80" height="80" />
            </a>
            <p className="max-w-[30ch] text-sm leading-[1.8] text-warmgrey">
              An independent digital studio focused on creating thoughtful websites and digital experiences.
            </p>
          </div>

          <div className="footer-column">
            <h4 className="mb-5 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-copper">
              Navigation
            </h4>
            <ul className="space-y-3.5">
              {footerNav.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-charcoal/75 hover:text-copper transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="mb-5 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-copper">
              Services
            </h4>
            <ul className="space-y-3.5">
              {footerServices.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => handleNavClick(e, '#services')}
                    className="text-sm text-charcoal/75 hover:text-copper transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="mb-5 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-copper">
              Connect
            </h4>
            <ul className="space-y-3.5">
              {socialLinks.filter(({ href }) => href).map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-charcoal/75 transition-colors duration-200 hover:text-copper"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom flex flex-col gap-3 border-t border-charcoal/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] tracking-wide text-warmgrey">
            © {CURRENT_YEAR} SYSCRAFT. All rights reserved.
          </p>
          <p className="text-[10px] tracking-wide text-warmgrey">
            Independent Digital Studio · Pakistan
          </p>
        </div>
      </div>
    </footer>
  )
}

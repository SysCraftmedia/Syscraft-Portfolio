import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll and close on Escape when mobile menu open
  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow
    if (isOpen) document.body.style.overflow = 'hidden'
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false)
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      window.addEventListener('resize', handleResize)
    }
    return () => {
      document.body.style.overflow = previousBodyOverflow
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    if (isOpen) menuButtonRef.current?.focus()
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'auto' })
    }
  }

  return (
    <header
      className={`site-header fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'scrolled bg-offwhite/95 backdrop-blur-sm'
          : 'bg-offwhite/85'
      }`}
    >
      <nav className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16" aria-label="Main navigation">
        <div className="flex h-[4.5rem] items-center justify-between md:h-20">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="brand-link inline-flex items-center"
            aria-label="SYSCRAFT Home"
          >
            <img
              src={logo}
              alt="SYSCRAFT"
              className="h-12 w-12 object-contain md:h-16 md:w-16"
              width="64"
              height="64"
            />
          </a>

          <div className="hidden items-center gap-7 md:flex lg:gap-9">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="nav-link text-[11px] font-medium uppercase tracking-[0.12em] text-charcoal/70 transition-colors duration-200 hover:text-copper"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="nav-cta inline-flex min-h-11 items-center border border-charcoal/15 px-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal transition-colors duration-200 hover:border-copper hover:text-copper"
            >
              Start a Project
            </a>
          </div>

          <button
            ref={menuButtonRef}
            onClick={() => setIsOpen(!isOpen)}
            className="mobile-menu-toggle flex min-h-11 min-w-11 items-center justify-center p-2 text-charcoal md:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`mobile-navigation fixed inset-0 top-[4.5rem] z-40 transition-all duration-300 md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="mobile-navigation-inner flex h-full flex-col items-start px-6 pb-12 pt-8 sm:px-10">
          <p className="mb-9 font-mono text-[9px] uppercase tracking-[0.2em] text-copper">Independent Digital Studio</p>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="mobile-nav-link border-b border-charcoal/10 py-3 font-heading text-[clamp(2rem,7vw,3rem)] text-charcoal transition-colors duration-200 hover:text-copper"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="mt-auto inline-flex min-h-14 items-center border border-charcoal/20 px-7 font-heading text-sm font-semibold text-charcoal transition-colors duration-200 hover:border-charcoal hover:bg-charcoal hover:text-white"
          >
            Start a Project
          </a>
        </div>
      </div>
    </header>
  )
}

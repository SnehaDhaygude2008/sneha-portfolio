import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')
  const [scrolled, setScrolled] = useState(false)
  const navContainerRef = useRef(null)
  const toggleButtonRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean)

      if (sections.length === 0) return

      const scrollPosition = window.scrollY + 140
      let current = '#home'

      for (const section of sections) {
        if (section.offsetTop <= scrollPosition) {
          current = `#${section.id}`
        }
      }

      setActiveLink(current)
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen((prev) => {
          if (prev) {
            toggleButtonRef.current?.focus()
          }
          return false
        })
      }
    }

    const handlePointerDown = (event) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target)
      ) {
        setMenuOpen(false)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  const handleLinkClick = (href) => {
    setActiveLink(href)
    setMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3.5 sm:px-6 lg:px-8 pt-3.5 sm:pt-5">
      <div ref={navContainerRef} className="max-w-5xl mx-auto">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-full border px-4 sm:px-6 py-2 sm:py-3 transition-all duration-300 ${
            scrolled
              ? 'bg-white/90 backdrop-blur-xl border-[#E9DDF5] shadow-[0_10px_32px_-12px_rgba(48,37,54,0.14)]'
              : 'bg-white/75 backdrop-blur-md border-[#E9DDF5]/90 shadow-[0_8px_28px_-14px_rgba(167,139,202,0.28)]'
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="font-serif text-[1.35rem] font-semibold tracking-tight text-[#302536] transition-opacity duration-200 hover:opacity-80 shrink-0"
          >
            Sneha<span className="text-[#A78BCA]">.</span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.href
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-[#302536] bg-[#E9DDF5]/65'
                        : 'text-[#817687] hover:text-[#302536] hover:bg-[#F8E5ED]/60'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA */}
          <a
            href="#contact"
            onClick={() => handleLinkClick('#contact')}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#E9DDF5] hover:bg-[#A78BCA] text-[#302536] hover:text-white px-5 py-2 text-sm font-medium transition-all duration-300 shrink-0 group"
          >
            Let&apos;s Talk
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleButtonRef}
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#302536] hover:bg-[#F8E5ED]/70 transition-colors cursor-pointer shrink-0"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation-menu"
              role="region"
              aria-label="Mobile navigation menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mt-3 max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-3xl bg-white/95 backdrop-blur-xl border border-[#E9DDF5] p-3.5 sm:p-4 shadow-[0_18px_40px_-16px_rgba(48,37,54,0.16)]"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = activeLink === link.href
                  return (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={() => handleLinkClick(link.href)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`block px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#E9DDF5]/70 text-[#302536]'
                            : 'text-[#817687] hover:bg-[#F8E5ED]/60 hover:text-[#302536]'
                        }`}
                      >
                        {link.name}
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-3 pt-3 border-t border-[#E9DDF5]/80">
                <a
                  href="#contact"
                  onClick={() => handleLinkClick('#contact')}
                  className="flex items-center justify-center gap-1.5 w-full rounded-full bg-[#A78BCA] hover:bg-[#8F70B5] text-white px-5 py-3 text-sm font-medium transition-colors"
                >
                  Let&apos;s Talk
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Navbar

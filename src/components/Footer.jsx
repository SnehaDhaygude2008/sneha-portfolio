import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
]

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/SnehaDhaygude2008',
    icon: FaGithub,
    external: true,
    hoverClass: 'hover:bg-[#E9DDF5] hover:border-[#A78BCA]/60',
    label: 'GitHub profile',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sneha-dhaygude-91b01b381',
    icon: FaLinkedinIn,
    external: true,
    hoverClass: 'hover:bg-[#F8E5ED] hover:border-[#D99AAF]/60',
    label: 'LinkedIn profile',
  },
  {
    name: 'Email',
    href: 'mailto:snehadhaygude17@gmail.com',
    icon: Mail,
    external: false,
    hoverClass: 'hover:bg-[#E9DDF5] hover:border-[#A78BCA]/60',
    label: 'Send email to snehadhaygude17@gmail.com',
  },
]

const currentYear = new Date().getFullYear()

const Footer = () => {
  const prefersReducedMotion = useReducedMotion()

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="relative w-full bg-[#FAF5FC] border-t border-[#E9DDF5] px-5 sm:px-8 md:px-10 lg:px-12 pt-14 pb-10 overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto"
      >
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col items-center text-center md:items-start md:text-left">
            <a
              href="#home"
              className="font-serif text-2xl font-semibold tracking-tight text-[#302536] hover:opacity-80 transition-opacity"
            >
              Sneha Dhaygude<span className="text-[#A78BCA]">.</span>
            </a>
            <p className="mt-3 text-sm sm:text-[15px] text-[#817687] leading-relaxed max-w-xs">
              Building ideas into meaningful digital experiences.
            </p>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-4 flex flex-col items-center md:items-start"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A78BCA] mb-4">
              Quick Links
            </p>
            <ul className="flex flex-wrap justify-center md:grid md:grid-cols-2 gap-x-8 gap-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-[#817687] hover:text-[#302536] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links & Back to Top */}
          <div className="md:col-span-3 flex flex-col items-center md:items-end">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D99AAF] mb-4">
              Connect
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E9DDF5] text-[#302536] shadow-xs transition-all duration-300 hover:-translate-y-0.5 ${item.hoverClass}`}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                )
              })}

              <button
                type="button"
                onClick={handleBackToTop}
                aria-label="Back to top"
                title="Back to top"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#A78BCA] hover:bg-[#8F70B5] text-white shadow-[0_8px_18px_-8px_rgba(167,139,202,0.75)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ml-1"
              >
                <ArrowUp size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-[#E9DDF5]/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-[13px] text-[#817687] text-center sm:text-left">
          <p>&copy; {currentYear} Sneha Dhaygude. All rights reserved.</p>
          <p>
            Made with{' '}
            <span className="text-[#D99AAF]" aria-hidden="true">
              &#9825;
            </span>
            <span className="sr-only">love</span> using React &amp; Tailwind CSS
          </p>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer

import { motion } from 'framer-motion'
import { ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
})

const Hero = () => {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full flex items-center bg-[#FFFAFC] px-5 sm:px-8 md:px-10 lg:px-12 pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-12 overflow-x-clip"
    >
      {/* Subtle Ambient Pastel Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] lg:w-[480px] lg:h-[480px] rounded-full bg-[#F8E5ED]/75 blur-[80px] sm:blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-20 w-[240px] h-[240px] sm:w-[380px] sm:h-[380px] lg:w-[460px] lg:h-[460px] rounded-full bg-[#E9DDF5]/70 blur-[85px] sm:blur-[100px]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 md:gap-14 lg:gap-10 xl:gap-16 items-center">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 flex flex-col items-start text-left w-full max-w-xl lg:max-w-2xl mx-auto lg:mx-0">
          {/* Welcome Badge */}
          <motion.div
            {...fadeUp(0.05)}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#F8E5ED] border border-[#D99AAF]/30 text-[#7A546B] text-xs sm:text-sm font-medium tracking-wide mb-5 sm:mb-7 max-w-full"
          >
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#D99AAF] shrink-0"
            />
            Welcome to my portfolio
          </motion.div>

          {/* Intro Line */}
          <motion.p
            {...fadeUp(0.12)}
            className="text-[15px] sm:text-lg font-medium text-[#A78BCA] tracking-wide mb-1.5 sm:mb-2"
          >
            Hello, I&apos;m
          </motion.p>

          {/* Main Display Heading */}
          <motion.h1
            {...fadeUp(0.18)}
            className="font-serif text-[clamp(2.55rem,11vw,3.4rem)] sm:text-[clamp(3.35rem,7.2vw,4.5rem)] lg:text-[clamp(3.6rem,5.2vw,5.15rem)] font-medium text-[#302536] leading-[1.06] tracking-[-0.02em] break-words"
          >
            Sneha
            <br />
            <span className="italic font-normal text-[#A78BCA]">
              Dhaygude.
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.div
            {...fadeUp(0.25)}
            className="flex items-center gap-2.5 sm:gap-3 mt-4 sm:mt-6"
          >
            <span
              aria-hidden="true"
              className="w-6 sm:w-8 h-px bg-[#D99AAF] shrink-0"
            />
            <p className="font-sans text-[1.05rem] sm:text-xl md:text-[1.35rem] font-medium text-[#302536]/85 tracking-[-0.01em] leading-snug">
              Developer &amp; Creative Thinker
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            {...fadeUp(0.32)}
            className="text-[15px] sm:text-base md:text-[1.04rem] text-[#817687] leading-[1.75] sm:leading-[1.8] mt-4 sm:mt-5 max-w-[34rem]"
          >
            I love transforming ideas into meaningful digital experiences.
            Exploring technology, building creative solutions, and continuously
            learning something new.
          </motion.p>

          {/* Call-to-Action Buttons */}
          <motion.div
            {...fadeUp(0.4)}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mt-7 sm:mt-9 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-7 py-3.5 rounded-full bg-[#A78BCA] hover:bg-[#8F70B5] text-white text-sm sm:text-[15px] font-medium shadow-[0_10px_24px_-10px_rgba(167,139,202,0.65)] hover:shadow-[0_14px_28px_-10px_rgba(143,112,181,0.7)] transition-all duration-300 hover:-translate-y-0.5 group"
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
              />
            </a>

            <a
              href="/resume.pdf"
              download="Sneha_Dhaygude_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-7 py-3.5 rounded-full bg-white hover:bg-[#E9DDF5]/60 border border-[#D9C8EC] text-[#302536] text-sm sm:text-[15px] font-medium shadow-[0_6px_18px_-12px_rgba(48,37,54,0.16)] transition-all duration-300 hover:-translate-y-0.5 group"
            >
              Download Resume
              <Download
                size={17}
                className="text-[#A78BCA] transition-transform duration-300 group-hover:translate-y-0.5 shrink-0"
              />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            {...fadeUp(0.48)}
            className="flex items-center gap-3 sm:gap-3.5 mt-7 sm:mt-10"
          >
            <span className="text-xs sm:text-sm font-medium text-[#817687] tracking-wide mr-1">
              Find me on
            </span>

            <a
              href="https://github.com/SnehaDhaygude2008"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center w-11 h-11 lg:w-10 lg:h-10 rounded-full bg-white border border-[#E9DDF5] text-[#302536] hover:bg-[#E9DDF5] hover:text-[#302536] hover:border-[#A78BCA]/50 transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
            >
              <FaGithub size={17} />
            </a>

            <a
              href="https://www.linkedin.com/in/sneha-dhaygude-91b01b381"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center w-11 h-11 lg:w-10 lg:h-10 rounded-full bg-white border border-[#E9DDF5] text-[#302536] hover:bg-[#F8E5ED] hover:text-[#302536] hover:border-[#D99AAF]/60 transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
            >
              <FaLinkedinIn size={16} />
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex flex-col items-center justify-center py-2 sm:py-6 lg:py-4 w-full"
        >
          <div className="relative w-full max-w-[248px] min-[375px]:max-w-[280px] min-[430px]:max-w-[305px] sm:max-w-[330px] lg:max-w-[335px] xl:max-w-[365px] flex flex-col items-center">
            <div className="relative w-full aspect-[3/4] flex items-center justify-center">
              {/* Soft Gradient Background Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 sm:-inset-7 rounded-full bg-gradient-to-br from-[#E9DDF5] via-[#F8E5ED]/80 to-transparent blur-2xl opacity-90"
              />

              {/* Delicate Offset Arch Outline */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 sm:translate-x-4 sm:translate-y-4 rounded-t-full rounded-b-[140px] border border-[#D99AAF]/45"
              />

              {/* Main Arch Image Frame */}
              <div className="relative w-full h-full rounded-t-full rounded-b-[140px] overflow-hidden border-[6px] sm:border-[8px] border-white bg-[#E9DDF5]/40 shadow-[0_24px_60px_-20px_rgba(48,37,54,0.2)]">
                <img
                  src="/images/sneha-profile.webp"
                  alt="Portrait of Sneha Dhaygude smiling outdoors"
                  className="w-full h-full object-cover object-[50%_12%]"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Subtle Pastel Pink Decorative Shape */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-1.5 -right-1.5 sm:-top-3 sm:-right-4 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#F8E5ED] border-[3px] sm:border-4 border-white shadow-[0_10px_24px_-8px_rgba(217,154,175,0.45)] flex items-center justify-center text-[#D99AAF]"
              >
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.8} />
              </motion.div>

              {/* Subtle Floating Tech Pill (tablet & desktop) */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="hidden sm:inline-flex items-center gap-1.5 absolute top-[26%] sm:-left-10 lg:-left-6 xl:-left-9 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E9DDF5] shadow-[0_10px_24px_-12px_rgba(48,37,54,0.18)] text-xs font-medium text-[#302536] whitespace-nowrap"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#A78BCA]"
                />
                React · UI Craft
              </motion.div>
            </div>

            {/* Status Card (stacked below photo on mobile, floating overlay on tablet & desktop) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="mt-6 sm:mt-0 sm:absolute sm:-right-5 sm:bottom-8 max-w-full bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-[#E9DDF5] shadow-[0_14px_30px_-14px_rgba(48,37,54,0.18)] sm:whitespace-nowrap"
            >
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D99AAF] opacity-65" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D99AAF]" />
                </span>
                <div>
                  <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#817687] leading-none mb-1">
                    Status
                  </p>
                  <p className="text-xs sm:text-[13px] font-semibold text-[#302536] leading-snug sm:leading-none">
                    Currently Learning &amp; Building
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

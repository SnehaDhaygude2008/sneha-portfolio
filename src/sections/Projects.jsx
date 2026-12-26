import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import {
  featuredProjects,
  otherProjects,
  techIcons,
} from '../data/projects'

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const ProjectVisual = ({ project, featured = false }) => {
  const Icon = project.visualIcon
  const isPink = project.tone === 'pink'

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden border-b transition-colors duration-300 ${
        featured ? 'h-44 sm:h-48' : 'h-32 sm:h-36'
      } ${
        isPink
          ? 'bg-gradient-to-br from-[#FBF0F5] via-[#F8E5ED] to-[#EFE7F8] border-[#F0DCE5]'
          : 'bg-gradient-to-br from-[#F2EBF9] via-[#E9DDF5] to-[#FBF0F5] border-[#E9DDF5]'
      }`}
    >
      {/* Subtle geometric dot grid */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(167, 139, 202, 0.35) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Abstract pastel rings and soft shapes */}
      {project.visualType === 'venture' && (
        <>
          <div className="absolute -right-8 -top-10 w-44 h-44 rounded-full border border-[#A78BCA]/35 transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute -right-2 -top-4 w-28 h-28 rounded-full bg-white/45 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute left-8 bottom-4 flex items-end gap-1.5 opacity-80">
            <span className="w-3 h-5 rounded-t-md bg-white/70" />
            <span className="w-3 h-9 rounded-t-md bg-[#D99AAF]/50" />
            <span className="w-3 h-14 rounded-t-md bg-[#A78BCA]/60" />
          </div>
        </>
      )}

      {project.visualType === 'neuro' && (
        <>
          <div className="absolute -left-10 -bottom-10 w-44 h-44 rounded-full border border-[#D99AAF]/40 transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute right-8 top-6 flex flex-col gap-2 w-28 opacity-85 transition-transform duration-500 group-hover:-translate-y-0.5">
            <span className="h-2.5 w-full rounded-full bg-white/75" />
            <span className="h-2.5 w-4/5 rounded-full bg-[#A78BCA]/35" />
            <span className="h-2.5 w-3/5 rounded-full bg-[#D99AAF]/45" />
          </div>
        </>
      )}

      {project.visualType === 'hostel' && (
        <>
          <div className="absolute -right-6 -bottom-8 w-32 h-32 rounded-full bg-white/40 transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute left-6 bottom-5 grid grid-cols-3 gap-1.5 opacity-80">
            <span className="w-3 h-3 rounded bg-white/80" />
            <span className="w-3 h-3 rounded bg-[#A78BCA]/35" />
            <span className="w-3 h-3 rounded bg-white/80" />
            <span className="w-3 h-3 rounded bg-[#D99AAF]/40" />
            <span className="w-3 h-3 rounded bg-white/80" />
            <span className="w-3 h-3 rounded bg-[#A78BCA]/35" />
          </div>
        </>
      )}

      {project.visualType === 'queue' && (
        <>
          <div className="absolute -left-8 -top-8 w-28 h-28 rounded-full border border-[#D99AAF]/35 transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute right-6 bottom-6 flex items-center gap-2 opacity-85">
            <span className="w-6 h-2 rounded-full bg-white/75" />
            <span className="w-8 h-2 rounded-full bg-[#D99AAF]/55" />
            <span className="w-5 h-2 rounded-full bg-[#A78BCA]/50" />
          </div>
        </>
      )}

      {project.visualType === 'vault' && (
        <>
          <div className="absolute -right-6 -top-6 w-28 h-28 rounded-2xl rotate-12 border border-[#A78BCA]/35 bg-white/25 transition-transform duration-500 group-hover:rotate-6" />
          <div className="absolute left-6 bottom-5 w-16 h-10 rounded-xl bg-white/55 border border-white/80" />
        </>
      )}

      {/* Center Emblem */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`flex items-center justify-center rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-[0_14px_30px_-14px_rgba(48,37,54,0.2)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 ${
            featured ? 'w-16 h-16' : 'w-13 h-13'
          } ${isPink ? 'text-[#A25C77]' : 'text-[#6B4E93]'}`}
        >
          <Icon size={featured ? 28 : 22} strokeWidth={1.75} />
        </div>
      </div>

      {/* Editorial Index Number */}
      <span className="absolute top-4 left-5 font-serif italic text-lg font-medium text-[#302536]/55">
        {project.number}
      </span>

      {/* Category Pill */}
      <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-white text-[11px] font-medium text-[#302536]/80 shadow-sm">
        {project.category}
      </span>
    </div>
  )
}

const TechBadge = ({ name, isPink }) => {
  const Icon = techIcons[name]

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-200 ${
        isPink
          ? 'bg-[#FDF6F9] border-[#F0DCE5] text-[#302536] hover:border-[#D99AAF]/70'
          : 'bg-[#F7F2FC] border-[#E9DDF5] text-[#302536] hover:border-[#A78BCA]/65'
      }`}
    >
      {Icon && (
        <Icon
          size={13}
          aria-hidden="true"
          className={isPink ? 'text-[#9E5974] shrink-0' : 'text-[#6B4E93] shrink-0'}
        />
      )}
      {name}
    </span>
  )
}

const ProjectCard = ({ project, featured = false, delay = 0, extraClass = '' }) => {
  const isPink = project.tone === 'pink'

  return (
    <motion.article
      {...reveal(delay)}
      className={`group flex flex-col rounded-3xl bg-white border overflow-hidden shadow-[0_14px_36px_-20px_rgba(48,37,54,0.16)] hover:-translate-y-1 transition-all duration-300 ${
        isPink
          ? 'border-[#F0DCE5] hover:border-[#D99AAF]/70 hover:shadow-[0_22px_46px_-22px_rgba(217,154,175,0.4)]'
          : 'border-[#E9DDF5] hover:border-[#A78BCA]/65 hover:shadow-[0_22px_46px_-22px_rgba(167,139,202,0.4)]'
      } ${extraClass}`}
    >
      <ProjectVisual project={project} featured={featured} />

      <div
        className={`flex flex-col flex-1 ${
          featured ? 'p-6 sm:p-7 lg:p-8' : 'p-6'
        }`}
      >
        {/* Title Row + Status */}
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div>
            <h3
              className={`font-serif font-medium text-[#302536] leading-snug ${
                featured ? 'text-2xl sm:text-[1.7rem]' : 'text-xl sm:text-[1.35rem]'
              }`}
            >
              {project.title}
            </h3>
            <p
              className={`mt-1 text-sm font-medium ${
                isPink ? 'text-[#A25C77]' : 'text-[#7F62A8]'
              }`}
            >
              {project.subtitle}
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F2ECF8] border border-[#E9DDF5] text-[#4E3B63] text-[11px] font-medium shrink-0">
            <CheckCircle2
              size={12}
              aria-hidden="true"
              className="text-[#8F70B5]"
            />
            {project.status}
          </span>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm sm:text-[15px] text-[#817687] leading-[1.75]">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} name={tech} isPink={isPink} />
          ))}
        </div>

        {/* Action Bar (only rendered when GitHub URL is available) */}
        {project.github && (
          <div className="mt-auto pt-6">
            <div className="pt-5 border-t border-[#E9DDF5]/70">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 group/btn ${
                  isPink
                    ? 'bg-[#F8E5ED] hover:bg-[#D99AAF] text-[#302536] hover:text-white'
                    : 'bg-[#E9DDF5] hover:bg-[#A78BCA] text-[#302536] hover:text-white'
                }`}
              >
                <FaGithub size={15} aria-hidden="true" />
                View on GitHub
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  )
}

const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full bg-[#FFFAFC] px-5 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-24 lg:py-28 scroll-mt-16 overflow-x-clip"
    >
      {/* Subtle Top Section Divider */}
      <div
        aria-hidden="true"
        className="max-w-6xl mx-auto mb-16 sm:mb-20 h-px bg-gradient-to-r from-transparent via-[#E9DDF5] to-transparent"
      />

      {/* Ambient Pastel Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -right-24 w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#F8E5ED]/60 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -left-24 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#E9DDF5]/60 blur-[95px]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Section Introduction */}
        <motion.div
          {...reveal(0)}
          className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F8E5ED]/80 border border-[#D99AAF]/30 text-[#7A546B] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] mb-4">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#D99AAF] shrink-0"
            />
            Selected Work
          </div>

          <h2
            id="projects-heading"
            className="font-serif text-[clamp(2rem,4.8vw,3.2rem)] font-medium text-[#302536] leading-[1.12] tracking-[-0.02em]"
          >
            Things I&apos;ve{' '}
            <span className="italic font-normal text-[#A78BCA]">Built</span>
          </h2>

          <p className="mt-4 text-[15px] sm:text-base text-[#817687] leading-[1.78] max-w-xl">
            A collection of projects where I&apos;ve explored ideas,
            experimented with technologies, and built solutions to real-world
            problems.
          </p>
        </motion.div>

        {/* Featured Projects Row (VentureForge AI & NeuroHire) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-stretch">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured
              delay={0.07 * index}
            />
          ))}
        </div>

        {/* Secondary Projects Row (Hostel Hub, CloudQueue, SecureVault) */}
        <div className="mt-6 lg:mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {otherProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={0.06 * index}
              extraClass={
                index === otherProjects.length - 1
                  ? 'md:col-span-2 lg:col-span-1'
                  : ''
              }
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

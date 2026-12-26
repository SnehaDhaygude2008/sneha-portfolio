import { motion } from 'framer-motion'
import {
  BarChart3,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Calendar,
  Code2,
  Compass,
  Globe,
  GraduationCap,
  Layers,
  NotebookPen,
  Palette,
  Puzzle,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const technicalInterests = [
  {
    name: 'Web Development',
    icon: Globe,
    tone: 'lavender',
  },
  {
    name: 'Full-Stack Development',
    icon: Layers,
    tone: 'pink',
  },
  {
    name: 'Artificial Intelligence',
    icon: BrainCircuit,
    tone: 'lavender',
  },
  {
    name: 'Machine Learning',
    icon: Sparkles,
    tone: 'pink',
  },
  {
    name: 'UI/UX Designing',
    icon: Palette,
    tone: 'pink',
  },
  {
    name: 'Python Programming',
    icon: Code2,
    tone: 'lavender',
    featured: true,
  },
  {
    name: 'Data Science',
    icon: BarChart3,
    tone: 'pink',
    featured: true,
  },
]

const hobbies = [
  {
    title: 'Sports & Games',
    description:
      'Staying active, enjoying friendly games, and unwinding away from the screen.',
    icon: Trophy,
    tone: 'pink',
  },
  {
    title: 'Fictional Books',
    description:
      'Getting immersed in imaginative stories and thoughtful narratives in my free time.',
    icon: BookOpen,
    tone: 'lavender',
  },
  {
    title: 'Diary Writing',
    description:
      'Journaling my thoughts and everyday reflections to stay grounded and creative.',
    icon: NotebookPen,
    tone: 'pink',
  },
  {
    title: 'Problem Solving',
    description:
      'Breaking tricky challenges into clear, logical steps until a solution clicks.',
    icon: Puzzle,
    tone: 'lavender',
  },
  {
    title: 'Leadership',
    description:
      'Working collaboratively with others, sharing ideas openly, and supporting teamwork.',
    icon: Users,
    tone: 'pink',
  },
  {
    title: 'Continuous Learning',
    description:
      'Staying curious and eager to pick up new ideas, skills, and perspectives along the way.',
    icon: Compass,
    tone: 'lavender',
  },
]

const SectionEyebrow = ({ label }) => (
  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F8E5ED]/80 border border-[#D99AAF]/30 text-[#7A546B] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] mb-4">
    <span
      aria-hidden="true"
      className="w-1.5 h-1.5 rounded-full bg-[#D99AAF] shrink-0"
    />
    {label}
  </div>
)

const InfoCard = ({ children, className = '', delay = 0 }) => (
  <motion.article
    {...reveal(delay)}
    className={`rounded-3xl bg-white/90 backdrop-blur-sm border border-[#E9DDF5] p-6 sm:p-7 shadow-[0_12px_34px_-18px_rgba(48,37,54,0.16)] hover:shadow-[0_18px_40px_-18px_rgba(167,139,202,0.32)] hover:border-[#A78BCA]/50 hover:-translate-y-1 transition-all duration-300 ${className}`}
  >
    {children}
  </motion.article>
)

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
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
        className="pointer-events-none absolute top-28 -right-24 w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#E9DDF5]/55 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 -left-24 w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full bg-[#F8E5ED]/65 blur-[90px]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto space-y-16 sm:space-y-20 lg:space-y-24">
        {/* PART A & B: Editorial Introduction + Education & Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-start">
          {/* PART A: Introduction */}
          <motion.div
            {...reveal(0)}
            className="lg:col-span-7 flex flex-col items-start max-w-2xl"
          >
            <SectionEyebrow label="Get to know me" />

            <h2
              id="about-heading"
              className="font-serif text-[clamp(2.05rem,5vw,3.35rem)] font-medium text-[#302536] leading-[1.12] tracking-[-0.02em]"
            >
              A little about{' '}
              <span className="italic font-normal text-[#A78BCA]">me</span>{' '}
              &amp; my{' '}
              <span className="italic font-normal text-[#A78BCA]">journey.</span>
            </h2>

            <div className="mt-6 sm:mt-7 space-y-4 sm:space-y-5 text-[15px] sm:text-base text-[#817687] leading-[1.82] max-w-[38rem]">
              <p>
                Hey! I&apos;m{' '}
                <span className="font-medium text-[#302536]">
                  Sneha Dhaygude
                </span>
                , a Computer Engineering student who loves exploring
                technology, building creative solutions, and continuously
                learning new things.
              </p>

              <p>
                From developing web applications to exploring AI, Machine
                Learning, and Data Science, I enjoy experimenting with ideas and
                transforming them into meaningful digital experiences.
              </p>

              <p>
                I&apos;m currently pursuing my diploma at{' '}
                <span className="font-medium text-[#302536]">
                  Government Polytechnic Pune
                </span>{' '}
                and gaining professional exposure through my internship at{' '}
                <span className="font-medium text-[#302536]">
                  CogniMedAi India Pvt. Ltd.
                </span>
              </p>
            </div>
          </motion.div>

          {/* PART B: Education & Current Internship Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Card 1: Education */}
            <InfoCard delay={0.1}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#E9DDF5] text-[#6B4E93] flex items-center justify-center shrink-0">
                  <GraduationCap size={23} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A78BCA] mb-1">
                    Education
                  </p>
                  <h3 className="font-serif text-xl font-medium text-[#302536] leading-snug">
                    Government Polytechnic Pune
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#302536]/80">
                    Diploma in Computer Engineering
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9DDF5]/65 text-[#302536] text-xs font-medium">
                      <Calendar size={13} className="text-[#8F70B5] shrink-0" />
                      2024 – Present
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F8E5ED]/80 text-[#7A546B] text-xs font-medium">
                      Third Year · Sixth Semester
                    </span>
                  </div>
                </div>
              </div>
            </InfoCard>

            {/* Card 2: Current Internship */}
            <InfoCard delay={0.18}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F8E5ED] text-[#A25C77] flex items-center justify-center shrink-0">
                  <BriefcaseBusiness size={22} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D99AAF] mb-1">
                    Current Internship
                  </p>
                  <h3 className="font-serif text-xl font-medium text-[#302536] leading-snug">
                    CogniMedAi India Pvt. Ltd.
                  </h3>

                  <div className="mt-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8E5ED]/85 border border-[#D99AAF]/30 text-[#7A546B] text-xs font-medium">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D99AAF] opacity-65" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D99AAF]" />
                      </span>
                      Currently Interning
                    </span>
                  </div>
                </div>
              </div>
            </InfoCard>
          </div>
        </div>

        {/* PART C: Technical Interests */}
        <div>
          <motion.div
            {...reveal(0)}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7 sm:mb-8"
          >
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#A78BCA] mb-2">
                Technical Interests
              </p>
              <h3 className="font-serif text-[clamp(1.65rem,3.6vw,2.35rem)] font-medium text-[#302536] leading-[1.18] tracking-[-0.015em]">
                What sparks my{' '}
                <span className="italic font-normal text-[#A78BCA]">
                  curiosity?
                </span>
              </h3>
            </div>

            <p className="text-sm text-[#817687] max-w-xs sm:text-right leading-relaxed">
              Especially excited about deepening my skills in Python and Data
              Science.
            </p>
          </motion.div>

          <motion.div
            {...reveal(0.08)}
            className="flex flex-wrap gap-3 sm:gap-3.5"
          >
            {technicalInterests.map((interest) => {
              const Icon = interest.icon
              const isPink = interest.tone === 'pink'

              return (
                <div
                  key={interest.name}
                  className={`group inline-flex items-center gap-3 px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 cursor-default ${
                    interest.featured
                      ? 'bg-gradient-to-r from-[#F4ECFA] to-[#FBF0F5] border-[#A78BCA]/45 shadow-[0_10px_24px_-16px_rgba(167,139,202,0.5)] hover:border-[#A78BCA]/70'
                      : 'bg-white border-[#E9DDF5] shadow-[0_8px_22px_-16px_rgba(48,37,54,0.16)] hover:border-[#D99AAF]/60 hover:bg-[#FFFAFC]'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                      isPink
                        ? 'bg-[#F8E5ED] text-[#9E5974]'
                        : 'bg-[#E9DDF5] text-[#6B4E93]'
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.85} />
                  </span>

                  <span className="text-sm sm:text-[15px] font-medium text-[#302536] whitespace-nowrap">
                    {interest.name}
                  </span>

                  {interest.featured && (
                    <span
                      aria-label="Key focus area"
                      className="w-1.5 h-1.5 rounded-full bg-[#A78BCA] shrink-0"
                    />
                  )}
                </div>
              )
            })}
          </motion.div>
        </div>

        {/* PART D: Career Aspiration Feature Card */}
        <motion.div
          {...reveal(0.05)}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F1E8FA] via-[#FDF2F7] to-[#F8E5ED] border border-white ring-1 ring-[#E9DDF5] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_-24px_rgba(167,139,202,0.38)]"
        >
          {/* Subtle Decorative Blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/50 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/3 w-64 h-64 rounded-full bg-[#E9DDF5]/60 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#7A546B] mb-3">
                <span
                  aria-hidden="true"
                  className="w-5 h-px bg-[#D99AAF]"
                />
                Career Aspiration
              </p>

              <h3 className="font-serif text-[clamp(1.75rem,3.8vw,2.55rem)] font-medium text-[#302536] leading-[1.16] tracking-[-0.015em]">
                Where I see{' '}
                <span className="italic font-normal text-[#A78BCA]">
                  myself.
                </span>
              </h3>

              <div className="mt-5 space-y-4 text-[15px] sm:text-base text-[#5D5263] leading-[1.82] max-w-[40rem]">
                <p>
                  I&apos;m aspiring to build a career in{' '}
                  <span className="font-semibold text-[#302536]">
                    Data Science
                  </span>
                  , where I can explore data, uncover meaningful insights, and
                  solve real-world problems.
                </p>
                <p>
                  Alongside this goal, I enjoy{' '}
                  <span className="font-semibold text-[#302536]">
                    Full-Stack Web Development
                  </span>{' '}
                  and creating digital experiences that combine functionality
                  with thoughtful design.
                </p>
              </div>
            </div>

            {/* Restrained Abstract Data & Craft Visual */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="rounded-2xl bg-white/80 backdrop-blur-md border border-white p-5 shadow-[0_14px_30px_-18px_rgba(48,37,54,0.18)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#302536]">
                    <span className="w-7 h-7 rounded-lg bg-[#E9DDF5] text-[#6B4E93] flex items-center justify-center">
                      <BarChart3 size={15} />
                    </span>
                    Data &amp; Insights
                  </div>
                  <span className="w-2 h-2 rounded-full bg-[#D99AAF]" aria-hidden="true" />
                </div>

                {/* Minimal decorative trend bars (no fake metrics) */}
                <div
                  aria-hidden="true"
                  className="flex items-end gap-2 h-16 px-1"
                >
                  <span className="flex-1 h-[34%] rounded-t-lg bg-[#E9DDF5]" />
                  <span className="flex-1 h-[52%] rounded-t-lg bg-[#F8E5ED]" />
                  <span className="flex-1 h-[44%] rounded-t-lg bg-[#D9C8EC]" />
                  <span className="flex-1 h-[74%] rounded-t-lg bg-[#D99AAF]/70" />
                  <span className="flex-1 h-[92%] rounded-t-lg bg-[#A78BCA]" />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/85 border border-white text-xs font-medium text-[#302536] shadow-sm">
                  <Code2 size={14} className="text-[#A78BCA]" />
                  Python &amp; Data
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/85 border border-white text-xs font-medium text-[#302536] shadow-sm">
                  <Layers size={14} className="text-[#D99AAF]" />
                  Full-Stack Craft
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* PART E: Beyond the Code */}
        <div>
          <motion.div {...reveal(0)} className="mb-8 sm:mb-9">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#D99AAF] mb-2">
              Beyond the code
            </p>
            <h3 className="font-serif text-[clamp(1.65rem,3.6vw,2.35rem)] font-medium text-[#302536] leading-[1.18] tracking-[-0.015em]">
              There&apos;s more to me than{' '}
              <span className="italic font-normal text-[#A78BCA]">code.</span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {hobbies.map((hobby, index) => {
              const Icon = hobby.icon
              const isPink = hobby.tone === 'pink'

              return (
                <motion.div
                  key={hobby.title}
                  {...reveal(0.05 * index)}
                  className="group rounded-3xl bg-white/80 hover:bg-white border border-[#E9DDF5]/90 hover:border-[#D99AAF]/50 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(48,37,54,0.14)] hover:shadow-[0_14px_32px_-18px_rgba(217,154,175,0.35)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                        isPink
                          ? 'bg-[#F8E5ED] text-[#9E5974]'
                          : 'bg-[#E9DDF5]/85 text-[#6B4E93]'
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.85} />
                    </span>

                    <div className="min-w-0">
                      <h4 className="font-sans text-[15px] font-semibold text-[#302536] leading-snug">
                        {hobby.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#817687] leading-relaxed">
                        {hobby.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

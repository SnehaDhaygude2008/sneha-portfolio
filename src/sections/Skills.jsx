import { motion } from 'framer-motion'
import { skillCategories } from '../data/skills'

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const Skills = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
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
        className="pointer-events-none absolute top-24 -left-24 w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] rounded-full bg-[#F8E5ED]/60 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -right-20 w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] rounded-full bg-[#E9DDF5]/60 blur-[95px]"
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
            What I work with
          </div>

          <h2
            id="skills-heading"
            className="font-serif text-[clamp(2rem,4.8vw,3.2rem)] font-medium text-[#302536] leading-[1.12] tracking-[-0.02em]"
          >
            My Technical{' '}
            <span className="italic font-normal text-[#A78BCA]">Skills</span>
          </h2>

          <p className="mt-4 text-[15px] sm:text-base text-[#817687] leading-[1.78] max-w-xl">
            Technologies and tools I&apos;m exploring and using to build,
            create, and solve problems.
          </p>
        </motion.div>

        {/* Four Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon
            const isPink = category.tone === 'pink'

            return (
              <motion.article
                key={category.id}
                {...reveal(0.06 * index)}
                className={`group flex flex-col rounded-3xl border p-6 shadow-[0_12px_34px_-18px_rgba(48,37,54,0.14)] hover:-translate-y-1 transition-all duration-300 ${
                  isPink
                    ? 'bg-gradient-to-b from-white to-[#FDF6F9] border-[#F0DCE5] hover:border-[#D99AAF]/70 hover:shadow-[0_18px_40px_-18px_rgba(217,154,175,0.34)]'
                    : 'bg-gradient-to-b from-white to-[#F7F2FC] border-[#E9DDF5] hover:border-[#A78BCA]/60 hover:shadow-[0_18px_40px_-18px_rgba(167,139,202,0.34)]'
                }`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3.5 pb-5 mb-5 border-b border-[#E9DDF5]/70">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                      isPink
                        ? 'bg-[#F8E5ED] text-[#9E5974]'
                        : 'bg-[#E9DDF5] text-[#6B4E93]'
                    }`}
                  >
                    <CategoryIcon size={21} strokeWidth={1.85} />
                  </div>

                  <h3 className="font-serif text-[1.2rem] font-medium text-[#302536] leading-snug">
                    {category.title}
                  </h3>
                </div>

                {/* Skill List */}
                <ul className="flex flex-col gap-2.5 flex-1">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon

                    return (
                      <li
                        key={skill.name}
                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-white/85 border transition-all duration-200 hover:translate-x-0.5 ${
                          isPink
                            ? 'border-[#F3E2EA]/90 hover:border-[#D99AAF]/55 hover:bg-white'
                            : 'border-[#ECE2F6]/90 hover:border-[#A78BCA]/50 hover:bg-white'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            isPink
                              ? 'bg-[#F8E5ED]/75 text-[#8F4D68]'
                              : 'bg-[#E9DDF5]/75 text-[#5F4388]'
                          }`}
                        >
                          <SkillIcon size={16} />
                        </span>

                        <span className="text-sm font-medium text-[#302536] leading-snug">
                          {skill.name}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills

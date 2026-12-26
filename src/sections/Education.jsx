import { motion } from 'framer-motion'
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
} from 'lucide-react'
import AcademicGrowthChart from '../components/AcademicGrowthChart'
import {
  academicGrowthData,
  educationTimeline,
  semesterResults,
} from '../data/education'

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const StatusBadge = ({ status }) => {
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F2ECF8] border border-[#E9DDF5] text-[#4E3B63] text-[11px] font-medium shrink-0">
        <CheckCircle2
          size={11}
          aria-hidden="true"
          className="text-[#8F70B5]"
        />
        Completed
      </span>
    )
  }

  if (status === 'Pending') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8E5ED]/85 border border-[#D99AAF]/40 text-[#8F4D68] text-[11px] font-medium shrink-0">
        <Clock size={11} aria-hidden="true" className="text-[#D99AAF]" />
        Pending
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E9DDF5]/75 border border-[#A78BCA]/40 text-[#5F4388] text-[11px] font-medium shrink-0">
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A78BCA] opacity-65" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A78BCA]" />
      </span>
      In Progress
    </span>
  )
}

const Education = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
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
        className="pointer-events-none absolute top-28 -left-24 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#E9DDF5]/55 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -right-24 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#F8E5ED]/65 blur-[95px]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Section Introduction */}
        <motion.div
          {...reveal(0)}
          className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F8E5ED]/80 border border-[#D99AAF]/30 text-[#7A546B] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] mb-4">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#D99AAF] shrink-0"
            />
            My journey so far
          </div>

          <h2
            id="education-heading"
            className="font-serif text-[clamp(2rem,4.8vw,3.2rem)] font-medium text-[#302536] leading-[1.12] tracking-[-0.02em]"
          >
            My Educational{' '}
            <span className="italic font-normal text-[#A78BCA]">Journey</span>
          </h2>

          <p className="mt-4 text-[15px] sm:text-base text-[#817687] leading-[1.78] max-w-xl">
            Every step of my academic journey has helped me grow, discover my
            interests, and build the foundation for my future in technology.
          </p>
        </motion.div>

        {/* Timeline + Academic Performance Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-start">
          {/* Left: Vertical Academic Timeline */}
          <div className="lg:col-span-7 relative">
            {/* Vertical Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[21px] sm:left-[23px] w-0.5 bg-gradient-to-b from-[#E9DDF5] via-[#D99AAF]/55 to-[#E9DDF5] rounded-full"
            />

            <ol className="flex flex-col gap-6 sm:gap-7">
              {educationTimeline.map((stage, index) => {
                const Icon = stage.icon
                const isPink = stage.tone === 'pink'

                return (
                  <motion.li
                    key={stage.id}
                    {...reveal(0.08 * index)}
                    className="relative flex items-start gap-4 sm:gap-6 group"
                  >
                    {/* Circular Milestone Icon */}
                    <motion.div
                      initial={{ scale: 0.85, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.08 * index + 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-4 border-[#FFFAFC] shadow-[0_8px_20px_-8px_rgba(48,37,54,0.22)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                        isPink
                          ? 'bg-[#F8E5ED] text-[#9E5974]'
                          : 'bg-[#E9DDF5] text-[#6B4E93]'
                      }`}
                    >
                      <Icon size={19} strokeWidth={1.85} />
                    </motion.div>

                    {/* Stage Card */}
                    <article
                      className={`flex-1 min-w-0 rounded-3xl bg-white border p-5 sm:p-6 shadow-[0_12px_34px_-18px_rgba(48,37,54,0.14)] hover:-translate-y-1 transition-all duration-300 ${
                        isPink
                          ? 'border-[#F0DCE5] hover:border-[#D99AAF]/70 hover:shadow-[0_18px_40px_-20px_rgba(217,154,175,0.36)]'
                          : 'border-[#E9DDF5] hover:border-[#A78BCA]/65 hover:shadow-[0_18px_40px_-20px_rgba(167,139,202,0.36)]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <div className="inline-flex items-center gap-2">
                          <span className="font-serif italic text-sm font-medium text-[#817687]">
                            {stage.number}
                          </span>
                          <span
                            className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
                              isPink ? 'text-[#A25C77]' : 'text-[#8F70B5]'
                            }`}
                          >
                            {stage.level}
                          </span>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium shrink-0 ${
                            isPink
                              ? 'bg-[#F8E5ED]/80 text-[#7A546B]'
                              : 'bg-[#E9DDF5]/70 text-[#4E3B63]'
                          }`}
                        >
                          <Calendar size={12} aria-hidden="true" />
                          {stage.duration}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-[1.35rem] font-medium text-[#302536] leading-snug">
                        {stage.institution}
                      </h3>

                      {stage.course && (
                        <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#302536]/80">
                          {stage.course}
                        </p>
                      )}

                      {stage.status && (
                        <div className="mt-3.5">
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F2FC] border border-[#E9DDF5] text-[#5F4388] text-xs font-medium">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#A78BCA]"
                              aria-hidden="true"
                            />
                            {stage.status}
                          </span>
                        </div>
                      )}

                      {stage.achievement && (
                        <div className="mt-4 inline-flex flex-wrap items-center gap-2 sm:gap-2.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-[#FDF1F6] to-[#F4ECFA] border border-[#D99AAF]/40">
                          <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#7A546B]">
                            <Award
                              size={15}
                              aria-hidden="true"
                              className="text-[#A25C77] shrink-0"
                            />
                            {stage.achievement.exam}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-xs sm:text-sm font-semibold text-[#302536] shadow-xs border border-[#E9DDF5]">
                            {stage.achievement.percentage}
                          </span>
                        </div>
                      )}
                    </article>
                  </motion.li>
                )
              })}
            </ol>
          </div>

          {/* Right: Academic Performance Card */}
          <motion.aside
            {...reveal(0.14)}
            aria-labelledby="academic-performance-heading"
            className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-white via-white to-[#FAF5FC] border border-[#E9DDF5] p-6 sm:p-7 shadow-[0_18px_46px_-22px_rgba(167,139,202,0.32)] lg:sticky lg:top-28"
          >
            {/* Card Header */}
            <div className="flex items-start gap-3.5 pb-5 mb-5 border-b border-[#E9DDF5]/80">
              <div className="w-11 h-11 rounded-2xl bg-[#E9DDF5] text-[#6B4E93] flex items-center justify-center shrink-0">
                <GraduationCap size={21} strokeWidth={1.85} />
              </div>

              <div>
                <h3
                  id="academic-performance-heading"
                  className="font-serif text-[1.35rem] font-medium text-[#302536] leading-snug"
                >
                  My Academic Performance
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-[#817687]">
                  Diploma in Computer Engineering · Semester-wise results
                </p>
              </div>
            </div>

            {/* Semester-wise List */}
            <ul className="flex flex-col gap-3">
              {semesterResults.map((item) => {
                const isHighest = Boolean(item.highest)

                return (
                  <li
                    key={item.semester}
                    className={`rounded-2xl border px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 ${
                      isHighest
                        ? 'bg-gradient-to-r from-[#F3EBFA] via-[#FDF2F7] to-[#F8E5ED] border-[#A78BCA]/50 shadow-[0_10px_24px_-16px_rgba(167,139,202,0.5)]'
                        : 'bg-white border-[#ECE2F6] hover:border-[#D99AAF]/55'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-sm font-semibold text-[#302536]">
                          {item.semester}
                        </span>
                        {isHighest && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 border border-[#D99AAF]/40 text-[10px] font-semibold uppercase tracking-wider text-[#9E5974]">
                            <Award size={10} aria-hidden="true" />
                            Highest
                          </span>
                        )}
                      </div>

                      <StatusBadge status={item.status} />
                    </div>

                    <p
                      className={`mt-1.5 leading-snug ${
                        item.status === 'Completed'
                          ? isHighest
                            ? 'font-serif text-xl font-semibold text-[#302536]'
                            : 'font-serif text-lg font-medium text-[#302536]'
                          : 'text-sm font-medium text-[#817687]'
                      }`}
                    >
                      {item.value}
                    </p>
                  </li>
                )
              })}
            </ul>
          </motion.aside>
        </div>

        {/* Academic Growth Chart */}
        <motion.div {...reveal(0.12)} className="mt-10 sm:mt-12 lg:mt-14">
          <AcademicGrowthChart data={academicGrowthData} />
        </motion.div>
      </div>
    </section>
  )
}

export default Education

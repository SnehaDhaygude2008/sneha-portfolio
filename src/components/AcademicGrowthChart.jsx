import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Award, TrendingUp } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null

  const point = payload[0].payload

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-[#E9DDF5] px-4 py-3 shadow-[0_14px_32px_-14px_rgba(48,37,54,0.22)]">
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#817687]">
        {point.stage}
      </p>
      <div className="mt-1 flex items-center gap-2">
        <span className="font-serif text-lg font-semibold text-[#302536]">
          {point.percentage.toFixed(2)}%
        </span>
        {point.highest && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F8E5ED] border border-[#D99AAF]/40 text-[10px] font-semibold uppercase tracking-wider text-[#9E5974]">
            <Award size={10} aria-hidden="true" />
            Highest
          </span>
        )}
      </div>
    </div>
  )
}

const renderDataDot = (props) => {
  const { cx, cy, payload, index } = props
  if (cx == null || cy == null) return null

  if (payload?.highest) {
    return (
      <g key={`dot-highest-${index}`}>
        <circle cx={cx} cy={cy} r={11} fill="#F8E5ED" opacity={0.9} />
        <circle
          cx={cx}
          cy={cy}
          r={6}
          fill="#D99AAF"
          stroke="#FFFFFF"
          strokeWidth={2.5}
        />
      </g>
    )
  }

  return (
    <circle
      key={`dot-${index}`}
      cx={cx}
      cy={cy}
      r={5}
      fill="#A78BCA"
      stroke="#FFFFFF"
      strokeWidth={2.5}
    />
  )
}

const AcademicGrowthChart = ({ data = [], title = 'My Academic Growth' }) => {
  const prefersReducedMotion = useReducedMotion()
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 520px)').matches
      : false,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 520px)')
    const updateMatch = (event) => setIsCompact(event.matches)

    mediaQuery.addEventListener('change', updateMatch)
    return () => mediaQuery.removeEventListener('change', updateMatch)
  }, [])

  const highestPoint = data.reduce(
    (best, item) => (!best || item.percentage > best.percentage ? item : best),
    null,
  )

  return (
    <figure
      aria-labelledby="academic-growth-heading"
      className="rounded-3xl bg-gradient-to-b from-white via-white to-[#FCF6FA] border border-[#E9DDF5] p-6 sm:p-8 shadow-[0_18px_46px_-22px_rgba(167,139,202,0.3)]"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-[#E9DDF5]/80">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#F8E5ED] text-[#9E5974] flex items-center justify-center shrink-0">
            <TrendingUp size={21} strokeWidth={1.85} />
          </div>
          <div>
            <h3
              id="academic-growth-heading"
              className="font-serif text-[1.35rem] sm:text-[1.55rem] font-medium text-[#302536] leading-snug"
            >
              {title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#817687]">
              Percentage progression across declared SSC and Diploma results
            </p>
          </div>
        </div>

        {highestPoint && (
          <div className="inline-flex items-center gap-2 self-start sm:self-center px-3.5 py-2 rounded-full bg-gradient-to-r from-[#FDF1F6] to-[#F4ECFA] border border-[#D99AAF]/40 text-xs font-medium text-[#302536] shrink-0">
            <Award size={14} aria-hidden="true" className="text-[#A25C77]" />
            <span>
              Highest: <strong className="font-semibold">{highestPoint.percentage.toFixed(2)}%</strong>{' '}
              <span className="text-[#817687]">({highestPoint.stage})</span>
            </span>
          </div>
        )}
      </div>

      {/* Responsive Recharts Container */}
      <div
        role="img"
        aria-label={`Line chart showing academic percentages: ${data
          .map((item) => `${item.stage} ${item.percentage.toFixed(2)}%`)
          .join(', ')}.`}
        className="w-full h-[250px] sm:h-[290px] lg:h-[320px] min-w-0"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 16,
              right: isCompact ? 12 : 24,
              left: isCompact ? -4 : 0,
              bottom: 6,
            }}
          >
            <defs>
              <linearGradient
                id="academicGrowthGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#A78BCA" stopOpacity={0.28} />
                <stop offset="55%" stopColor="#F8E5ED" stopOpacity={0.34} />
                <stop offset="100%" stopColor="#FFFAFC" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#E9DDF5"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey={isCompact ? 'shortLabel' : 'stage'}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#817687', fontSize: isCompact ? 11 : 12 }}
              dy={10}
            />

            <YAxis
              domain={[88, 100]}
              ticks={[88, 91, 94, 97, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#817687', fontSize: isCompact ? 11 : 12 }}
              tickFormatter={(value) => `${value}%`}
              width={48}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: '#D99AAF',
                strokeWidth: 1.5,
                strokeDasharray: '4 4',
              }}
            />

            <Area
              type="monotone"
              dataKey="percentage"
              stroke="#A78BCA"
              strokeWidth={3}
              fill="url(#academicGrowthGradient)"
              dot={renderDataDot}
              activeDot={{
                r: 7,
                fill: '#D99AAF',
                stroke: '#FFFFFF',
                strokeWidth: 3,
              }}
              isAnimationActive={!prefersReducedMotion}
              animationDuration={900}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Screen-reader data table fallback */}
      <figcaption className="sr-only">
        {data.map((item) => `${item.stage}: ${item.percentage.toFixed(2)}%. `).join('')}
        Semesters V and VI are excluded because results are not yet available.
      </figcaption>
    </figure>
  )
}

export default AcademicGrowthChart

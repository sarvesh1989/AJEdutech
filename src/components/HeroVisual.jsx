import { motion, useReducedMotion } from 'framer-motion'
import { Award, BookOpen, Briefcase, CalendarDays, FlaskConical, GraduationCap, Hammer } from 'lucide-react'
import Icon from './Icon'
import { COURSES } from '../data/courses'

// Education-themed hero visual: a "learning path" card (how a student progresses at AJ Edutech),
// floating course chips, a certificate badge and batch modes. Everything shown is factual —
// no invented student counts or results.
const STEPS = [
  { icon: BookOpen, t: 'Learn the concepts', d: 'Structured classes from the basics' },
  { icon: FlaskConical, t: 'Practise in the lab', d: 'Hands-on work with mentor support' },
  { icon: Hammer, t: 'Build real projects', d: 'Work you can show employers' },
  { icon: Award, t: 'Get certified', d: 'Course certificate on completion' },
  { icon: Briefcase, t: 'Start your career', d: 'Job, freelancing or your own business' },
]

export default function HeroVisual() {
  const reduce = useReducedMotion()
  const pop = (d) => ({ initial: reduce ? false : { opacity: 0, y: 12, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { delay: d, duration: 0.5, ease: [0.22, 1, 0.36, 1] } })
  const shortName = (c) => c.short.replace(' & Emerging Technology', '').replace(' & Development', '').replace(' & Chip-Level Repair', ' Repair')
  const Chip = ({ c, i }) => (
    <motion.span {...pop(0.6 + i * 0.08)} className="floaty inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-2 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]" style={{ animationDelay: `${i * 0.7}s` }}>
      <span className={`grid h-5 w-5 place-items-center rounded-md bg-gradient-to-br ${c.accent}`}><Icon name={c.icon} className="h-3 w-3 text-white" /></span>
      {shortName(c)}
    </motion.span>
  )

  return (
    <div className="relative mx-auto w-full max-w-[500px] py-6">
      <div className="absolute inset-[10%] rounded-full bg-royal-2/35 blur-3xl" aria-hidden="true" />

      {/* Learning path card */}
      <motion.div {...pop(0.1)} className="relative mx-auto w-full rounded-3xl border border-white/10 bg-white p-5 sm:w-[86%] sm:p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-gold-2 shadow-md">
            <GraduationCap className="h-7 w-7 text-navy" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-royal">Your learning path</p>
            <p className="font-display text-lg font-extrabold text-navy">From classroom to career</p>
          </div>
        </div>
        <ol className="relative mt-5 space-y-3">
          <span className="absolute bottom-3 left-[17px] top-3 w-0.5 bg-gradient-to-b from-royal via-royal/40 to-gold" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <motion.li key={s.t} {...pop(0.25 + i * 0.1)} className="relative flex items-center gap-3">
              <span className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full ring-4 ring-white ${i === STEPS.length - 1 ? 'bg-gold text-navy' : 'bg-royal text-white'}`}>
                <s.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-navy">{s.t}</p>
                <p className="text-xs text-slate-soft">{s.d}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-mist px-3 py-2 text-xs font-medium text-navy">
          <CalendarDays className="h-4 w-4 shrink-0 text-royal" /> Classroom · Online · Weekend batches
        </div>
      </motion.div>

      {/* Course chips: one row above the card, one below — never covering it */}
      <div className="relative mt-5 flex flex-wrap justify-center gap-2">
        {COURSES.slice(0, 6).map((c, i) => <Chip key={c.slug} c={c} i={i} />)}
      </div>
    </div>
  )
}

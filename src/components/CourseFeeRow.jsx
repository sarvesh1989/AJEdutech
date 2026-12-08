import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon'
import { LENGTH_LABEL, formatINR } from '../data/courses'

// One course with its fee for each course length (4 months / 6 months / 1 year).
export default function CourseFeeRow({ course, tone = 'royal' }) {
  const hi = tone === 'emerald'
    ? { ring: 'ring-emerald-500/30 bg-emerald-50', label: 'text-emerald-700', price: 'text-emerald-800' }
    : { ring: 'ring-royal/25 bg-royal/[0.05]', label: 'text-royal', price: 'text-royal' }
  return (
    <div className="card group flex flex-col gap-5 p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-22px_rgba(11,69,168,0.45)] md:flex-row md:items-center">
      <Link to={`/courses/${course.slug}`} className="flex min-w-0 flex-1 items-center gap-4">
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${course.accent} text-white shadow-md transition duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          <Icon name={course.icon} className="h-6 w-6" />
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1 font-display text-lg font-bold text-navy group-hover:text-royal">
            {course.short} <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
          </span>
          <span className="block text-xs text-slate-soft">Online &amp; Offline · {course.level}</span>
        </span>
      </Link>
      <div className="grid grid-cols-3 gap-2 md:w-[420px] md:shrink-0">
        {Object.entries(course.fees).map(([m, fee]) => {
          const mid = m === '6'
          return (
            <div key={m} className={`rounded-xl px-2 py-2.5 text-center ring-1 ${mid ? hi.ring : 'bg-mist/60 ring-slate-200'}`}>
              <p className={`text-[10px] font-semibold uppercase tracking-wider ${mid ? hi.label : 'text-slate-soft'}`}>{LENGTH_LABEL[m]}</p>
              <p className={`font-display text-lg font-extrabold sm:text-xl ${mid ? hi.price : 'text-navy'}`}>{formatINR(fee)}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

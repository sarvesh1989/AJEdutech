import { getCourse } from '../../data/courses'

export const STATUS_STYLE = {
  New: 'bg-blue-50 text-blue-700 ring-blue-200',
  Contacted: 'bg-violet-50 text-violet-700 ring-violet-200',
  'Demo Scheduled': 'bg-amber-50 text-amber-800 ring-amber-200',
  Interested: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
  Enrolled: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Closed: 'bg-slate-100 text-slate-600 ring-slate-200',
  Scheduled: 'bg-amber-50 text-amber-800 ring-amber-200',
  Completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'No Show': 'bg-red-50 text-red-700 ring-red-200',
  Cancelled: 'bg-slate-100 text-slate-600 ring-slate-200',
}

export function StatusBadge({ status }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATUS_STYLE[status] || STATUS_STYLE.Closed}`}>{status}</span>
}

export const courseLabel = (slug) => getCourse(slug)?.short || slug || '—'
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—')

export function PageTitle({ title, text, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy">{title}</h1>
        {text && <p className="text-sm text-slate-soft">{text}</p>}
      </div>
      {children}
    </div>
  )
}

export function Empty({ text }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-soft">{text}</div>
}

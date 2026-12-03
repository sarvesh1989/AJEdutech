import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BellRing, CalendarDays, Inbox, Loader2, PhoneCall, Sparkles, Star, UserCheck, Users } from 'lucide-react'
import { listEnquiries } from '../../lib/store'
import { LEAD_STATUSES } from '../../data/site'
import { COURSES } from '../../data/courses'
import { Empty, PageTitle, StatusBadge, courseLabel, fmtDate } from './shared'

const METRICS = [
  { k: 'Total', icon: Users, c: 'text-navy bg-navy/5' },
  { k: 'New', icon: Inbox, c: 'text-blue-700 bg-blue-50' },
  { k: 'Contacted', icon: PhoneCall, c: 'text-violet-700 bg-violet-50' },
  { k: 'Demo Scheduled', icon: CalendarDays, c: 'text-amber-700 bg-amber-50' },
  { k: 'Interested', icon: Star, c: 'text-cyan-700 bg-cyan-50' },
  { k: 'Enrolled', icon: UserCheck, c: 'text-emerald-700 bg-emerald-50' },
]

function Bars({ rows }) {
  const max = Math.max(1, ...rows.map((r) => r.v))
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.k}>
          <div className="mb-1 flex justify-between text-sm"><span className="text-ink/80">{r.k}</span><span className="font-semibold tabular-nums text-navy">{r.v}</span></div>
          <div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-royal" style={{ width: `${(r.v / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  )
}

export default function Dashboard() {
  const [leads, setLeads] = useState(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    listEnquiries()
      .then(setLeads)
      .catch((e) => setErr(e.message))
  }, [])

  if (err) return <p className="rounded-xl bg-red-50 p-4 text-red-700">{err}</p>
  if (!leads) return <Loader2 className="mx-auto mt-20 h-8 w-8 animate-spin text-royal" />

  const count = (s) => (s === 'Total' ? leads.length : leads.filter((l) => l.status === s).length)
  const today = new Date().toLocaleDateString('en-CA') // local YYYY-MM-DD
  const followUps = leads.filter((l) => l.follow_up_date && l.follow_up_date <= today && !['Enrolled', 'Closed'].includes(l.status))
  const sources = Object.entries(leads.reduce((a, l) => ({ ...a, [l.source]: (a[l.source] || 0) + 1 }), {})).map(([k, v]) => ({ k, v })).sort((a, b) => b.v - a.v)
  const byCourse = COURSES.map((c) => ({ k: c.short, v: leads.filter((l) => l.course === c.slug).length }))
  const conv = leads.length ? Math.round((count('Enrolled') / leads.length) * 100) : 0

  return (
    <>
      <PageTitle title="Dashboard" text="Your admission office at a glance." />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {METRICS.map((m) => (
          <Link key={m.k} to={m.k === 'Total' ? '/admin/leads' : `/admin/leads?status=${encodeURIComponent(m.k)}`} className="card p-5 transition hover:-translate-y-0.5">
            <span className={`grid h-9 w-9 place-items-center rounded-lg ${m.c}`}><m.icon className="h-4 w-4" /></span>
            <p className="mt-3 font-display text-3xl font-extrabold tabular-nums text-navy">{count(m.k)}</p>
            <p className="text-sm text-slate-soft">{m.k === 'Total' ? 'Total Leads' : m.k}</p>
          </Link>
        ))}
      </div>

      <div className="card mt-6 p-6">
        <p className="mb-4 font-display font-bold text-navy">Lead pipeline</p>
        <div className="flex flex-wrap items-center gap-2">
          {LEAD_STATUSES.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className="rounded-xl border border-slate-200 px-4 py-2 text-center">
                <p className="font-display text-xl font-bold tabular-nums text-navy">{count(s)}</p>
                <p className="text-xs text-slate-soft">{s}</p>
              </div>
              {i < LEAD_STATUSES.length - 1 && <span className="text-slate-300">→</span>}
            </div>
          ))}
          <div className="ml-auto rounded-xl bg-emerald-50 px-4 py-2 text-emerald-800"><p className="font-display text-xl font-bold">{conv}%</p><p className="text-xs">Enrolment rate</p></div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="card p-6">
          <p className="mb-4 flex items-center gap-2 font-display font-bold text-navy"><BellRing className="h-4 w-4 text-red-500" /> Follow-ups due ({followUps.length})</p>
          {followUps.length ? (
            <ul className="divide-y divide-slate-100">
              {followUps.slice(0, 6).map((l) => (
                <li key={l.id} className="flex items-center justify-between py-2.5 text-sm">
                  <div><p className="font-semibold text-navy">{l.name}</p><p className="text-xs text-slate-soft">{courseLabel(l.course)} · due {fmtDate(l.follow_up_date)}</p></div>
                  <StatusBadge status={l.status} />
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-slate-soft">No follow-ups due. 🎉</p>}
        </div>
        <div className="card p-6">
          <p className="mb-4 flex items-center gap-2 font-display font-bold text-navy"><Sparkles className="h-4 w-4 text-royal" /> Lead sources</p>
          {sources.length ? <Bars rows={sources} /> : <p className="text-sm text-slate-soft">No leads yet.</p>}
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_2fr]">
        <div className="card p-6"><p className="mb-4 font-display font-bold text-navy">Leads by course</p><Bars rows={byCourse} /></div>
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between p-6 pb-3"><p className="font-display font-bold text-navy">Recent leads</p><Link to="/admin/leads" className="text-sm font-semibold text-royal">View all →</Link></div>
          {leads.length ? (
            <table className="w-full text-sm">
              <tbody className="divide-y divide-slate-100">
                {leads.slice(0, 6).map((l) => (
                  <tr key={l.id}>
                    <td className="px-6 py-3 font-semibold text-navy">{l.name}</td>
                    <td className="px-3 py-3 text-slate-soft">{courseLabel(l.course)}</td>
                    <td className="hidden px-3 py-3 text-slate-soft sm:table-cell">{l.source}</td>
                    <td className="px-6 py-3 text-right"><StatusBadge status={l.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <div className="p-6 pt-0"><Empty text="No enquiries yet. Submit a form on the website to see it here." /></div>}
        </div>
      </div>
    </>
  )
}

import { Link } from 'react-router-dom'
import { ExternalLink, Info } from 'lucide-react'
import { COURSES, courseDuration, formatINR } from '../../data/courses'
import Icon from '../../components/Icon'
import { PageTitle } from './shared'

export default function AdminCourses() {
  return (
    <>
      <PageTitle title="Courses" text={`${COURSES.length} courses published`} />
      <div className="mb-5 flex gap-3 rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
        <Info className="h-5 w-5 shrink-0" />
        <p>Course content is managed in <code className="rounded bg-white px-1.5">src/data/courses.js</code>. Fees for each course length are in the <code className="rounded bg-white px-1.5">fees</code> field.</p>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-soft">
            <tr><th className="px-5 py-3">Course</th><th className="px-3 py-3">Duration</th><th className="px-3 py-3">Modules</th><th className="px-3 py-3">Modes</th><th className="px-3 py-3">Fees (4M / 6M / 1Y)</th><th className="px-5 py-3" /></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COURSES.map((c) => (
              <tr key={c.slug}>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className={`grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${c.accent}`}><Icon name={c.icon} className="h-4 w-4 text-white" /></span>
                    <div><p className="font-semibold text-navy">{c.name}</p><p className="text-xs text-slate-soft">/courses/{c.slug}</p></div>
                  </div>
                </td>
                <td className={`px-3 py-3 ${c.duration ? '' : 'text-amber-700'}`}>{courseDuration(c)}</td>
                <td className="px-3 py-3">{c.modules.length}</td>
                <td className="px-3 py-3 text-slate-soft">{c.modes.join(', ')}</td>
                <td className="whitespace-nowrap px-3 py-3 font-medium text-navy">{Object.values(c.fees).map(formatINR).join(' / ')}</td>
                <td className="px-5 py-3 text-right"><Link to={`/courses/${c.slug}`} target="_blank" className="inline-flex items-center gap-1 text-sm font-semibold text-royal">View <ExternalLink className="h-3.5 w-3.5" /></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

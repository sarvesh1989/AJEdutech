import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowDownUp, Download, Loader2, Mail, Phone, Search, X } from 'lucide-react'
import { listEnquiries, updateEnquiry } from '../../lib/store'
import { LEAD_SOURCES, LEAD_STATUSES } from '../../data/site'
import { COURSES } from '../../data/courses'
import { waToNumber } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../../components/Icon'
import { Empty, PageTitle, STATUS_STYLE, courseLabel, fmtDate } from './shared'

function exportCsv(rows) {
  const cols = ['created_at', 'name', 'phone', 'email', 'course', 'source', 'status', 'mode', 'follow_up_date', 'assigned_to', 'notes', 'message']
  const esc = (v) => {
    let s = v == null ? '' : String(v)
    if (/^[=+\-@]/.test(s)) s = "'" + s // prevent spreadsheet formula injection
    return `"${s.replace(/"/g, '""')}"`
  }
  const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(c === 'course' ? courseLabel(r[c]) : r[c])).join(','))].join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }))
  a.download = `aj-edutech-leads-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

function LeadDrawer({ lead, onClose, onSave }) {
  const [f, setF] = useState({ status: lead.status, notes: lead.notes || '', follow_up_date: lead.follow_up_date || '', assigned_to: lead.assigned_to || '' })
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')
  const save = async () => {
    setSaving(true)
    setErr('')
    try {
      await onSave(lead.id, { ...f, follow_up_date: f.follow_up_date || null })
      onClose()
    } catch (e) {
      setErr(e.message)
    } finally {
      setSaving(false)
    }
  }
  const msg = `Hello ${lead.name}, this is AJ Edutech regarding your enquiry for ${courseLabel(lead.course)}.`
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-navy/40" onClick={onClose}>
      <div className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={`Lead ${lead.name}`}>
        <div className="flex items-start justify-between">
          <div><h2 className="font-display text-xl font-bold text-navy">{lead.name}</h2><p className="text-sm text-slate-soft">{courseLabel(lead.course)} · {lead.source}</p></div>
          <button onClick={onClose} aria-label="Close"><X className="h-5 w-5" /></button>
        </div>
        <div className="mt-5 space-y-2 text-sm">
          <a href={`tel:${lead.phone}`} className="flex items-center gap-2 text-navy hover:text-royal"><Phone className="h-4 w-4" />{lead.phone}</a>
          {lead.email && <a href={`mailto:${lead.email}`} className="flex items-center gap-2 text-navy hover:text-royal"><Mail className="h-4 w-4" />{lead.email}</a>}
          <p className="text-slate-soft">Received {fmtDate(lead.created_at)}{lead.mode ? ` · prefers ${lead.mode}` : ''}</p>
        </div>
        {lead.message && <p className="mt-4 rounded-xl bg-mist p-4 text-sm text-ink/80">{lead.message}</p>}
        <a href={waToNumber(lead.phone, msg)} target="_blank" rel="noopener noreferrer" className="btn-wa mt-5 w-full"><WhatsAppIcon /> WhatsApp student</a>
        <div className="mt-6 space-y-4 border-t border-slate-100 pt-6">
          <div>
            <label className="label" htmlFor="ld-status">Status</label>
            <select id="ld-status" className="input" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>{LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label" htmlFor="ld-fu">Follow-up date</label><input id="ld-fu" type="date" className="input" value={f.follow_up_date} onChange={(e) => setF({ ...f, follow_up_date: e.target.value })} /></div>
            <div><label className="label" htmlFor="ld-as">Assigned to</label><input id="ld-as" className="input" placeholder="Counsellor" value={f.assigned_to} onChange={(e) => setF({ ...f, assigned_to: e.target.value })} /></div>
          </div>
          <div><label className="label" htmlFor="ld-notes">Notes</label><textarea id="ld-notes" rows={5} className="input" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} placeholder="Call summary, questions, fee discussion…" /></div>
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button className="btn-blue w-full" onClick={save} disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin" />} Save changes</button>
        </div>
      </div>
    </div>
  )
}

export default function Leads() {
  const [params, setParams] = useSearchParams()
  const [leads, setLeads] = useState(null)
  const [err, setErr] = useState('')
  const [q, setQ] = useState('')
  const [course, setCourse] = useState('')
  const [source, setSource] = useState('')
  const [asc, setAsc] = useState(false)
  const [active, setActive] = useState(null)
  const status = params.get('status') || ''

  const load = () => listEnquiries().then(setLeads).catch((e) => setErr(e.message))
  useEffect(() => { load() }, [])

  const rows = useMemo(() => {
    if (!leads) return []
    const s = q.trim().toLowerCase()
    return leads
      .filter((l) => (!status || l.status === status) && (!course || l.course === course) && (!source || l.source === source))
      .filter((l) => !s || [l.name, l.phone, l.email].some((v) => v?.toLowerCase().includes(s)))
      .sort((a, b) => (asc ? 1 : -1) * a.created_at.localeCompare(b.created_at))
  }, [leads, q, status, course, source, asc])

  const save = async (id, patch) => { await updateEnquiry(id, patch); await load() }
  const quickStatus = async (id, s) => {
    try { await updateEnquiry(id, { status: s }) } catch (e) { alert(`Could not update status: ${e.message}`) }
    load()
  }

  if (err) return <p className="rounded-xl bg-red-50 p-4 text-red-700">{err}</p>
  if (!leads) return <Loader2 className="mx-auto mt-20 h-8 w-8 animate-spin text-royal" />

  return (
    <>
      <PageTitle title="Leads" text={`${rows.length} of ${leads.length} enquiries`}>
        <button className="btn-outline" onClick={() => exportCsv(rows)} disabled={!rows.length}><Download className="h-4 w-4" /> Export CSV</button>
      </PageTitle>
      <div className="card mb-4 grid gap-3 p-4 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className="input !pl-10" placeholder="Search name, phone, email" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search leads" />
        </div>
        <select className="input" value={status} onChange={(e) => setParams(e.target.value ? { status: e.target.value } : {})} aria-label="Filter by status">
          <option value="">All statuses</option>{LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className="input" value={course} onChange={(e) => setCourse(e.target.value)} aria-label="Filter by course">
          <option value="">All courses</option>{COURSES.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}
        </select>
        <select className="input" value={source} onChange={(e) => setSource(e.target.value)} aria-label="Filter by source">
          <option value="">All sources</option>{LEAD_SOURCES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {rows.length ? (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-soft">
              <tr>
                <th className="px-5 py-3 font-semibold">Student</th>
                <th className="px-3 py-3 font-semibold">Course</th>
                <th className="px-3 py-3 font-semibold">Source</th>
                <th className="px-3 py-3 font-semibold"><button className="flex items-center gap-1 uppercase" onClick={() => setAsc(!asc)}>Date <ArrowDownUp className="h-3 w-3" /></button></th>
                <th className="px-3 py-3 font-semibold">Follow-up</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((l) => (
                <tr key={l.id} className="hover:bg-mist/60">
                  <td className="px-5 py-3"><button className="text-left" onClick={() => setActive(l)}><p className="font-semibold text-navy hover:text-royal">{l.name}</p><p className="text-xs text-slate-soft">{l.phone}</p></button></td>
                  <td className="px-3 py-3 text-ink/80">{courseLabel(l.course)}</td>
                  <td className="px-3 py-3 text-slate-soft">{l.source}</td>
                  <td className="px-3 py-3 text-slate-soft">{fmtDate(l.created_at)}</td>
                  <td className="px-3 py-3 text-slate-soft">{fmtDate(l.follow_up_date)}</td>
                  <td className="px-3 py-3">
                    <select value={l.status} onChange={(e) => quickStatus(l.id, e.target.value)} className={`cursor-pointer rounded-full border-0 px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATUS_STYLE[l.status]}`} aria-label={`Status for ${l.name}`}>
                      {LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <a href={waToNumber(l.phone, `Hello ${l.name}, this is AJ Edutech regarding your enquiry for ${courseLabel(l.course)}.`)} target="_blank" rel="noopener noreferrer" className="grid h-8 w-8 place-items-center rounded-lg bg-[#25D366]/10 text-[#1a9e4b]" aria-label={`WhatsApp ${l.name}`}><WhatsAppIcon className="h-4 w-4" /></a>
                      <button onClick={() => setActive(l)} className="rounded-lg border border-slate-200 px-3 text-xs font-semibold text-royal hover:border-royal">Open</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <Empty text={leads.length ? 'No leads match these filters.' : 'No enquiries yet.'} />}
      {active && <LeadDrawer lead={active} onClose={() => setActive(null)} onSave={save} />}
    </>
  )
}

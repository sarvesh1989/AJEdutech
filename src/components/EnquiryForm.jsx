import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { COURSES, getCourse } from '../data/courses'
import { createEnquiry } from '../lib/store'
import { waLink, courseWaMessage, GENERAL_WA } from '../lib/whatsapp'
import { WhatsAppIcon } from './Icon'

export const PHONE_RE = /^[+]?[\d\s-]{10,15}$/
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(f) {
  const e = {}
  if (!f.name || f.name.trim().length < 2) e.name = 'Please enter your full name'
  if (!PHONE_RE.test(f.phone || '')) e.phone = 'Enter a valid 10-digit mobile number'
  if (f.email && !EMAIL_RE.test(f.email)) e.email = 'Enter a valid email address'
  return e
}

export function Field({ label, error, id, children, optional }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label} {optional && <span className="font-normal text-slate-400">(optional)</span>}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600" role="alert">{error}</p>}
    </div>
  )
}

export function SuccessPanel({ title, text, courseSlug }) {
  const c = getCourse(courseSlug)
  return (
    <div className="py-6 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50"><CheckCircle2 className="h-9 w-9 text-emerald-500" /></div>
      <h3 className="mt-4 font-display text-2xl font-bold text-navy">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-slate-soft">{text}</p>
      <a href={waLink(c ? courseWaMessage(c.name) : GENERAL_WA)} target="_blank" rel="noopener noreferrer" className="btn-wa mt-6">
        <WhatsAppIcon /> Continue on WhatsApp
      </a>
    </div>
  )
}

export default function EnquiryForm({ defaultCourse = '', source = 'Website', compact = false }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', course: defaultCourse, message: '' })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const v = validateContact(f)
    if (!f.course) v.course = 'Please choose a course'
    setErrors(v)
    if (Object.keys(v).length) return
    setState('loading')
    setErr('')
    try {
      await createEnquiry({ ...f, source })
      setState('done')
    } catch (ex) {
      setErr(ex.message)
      setState('idle')
    }
  }

  if (state === 'done')
    return <SuccessPanel title="Thank you! Enquiry received." text="Our counsellor will contact you shortly with course details, fees and batch timings." courseSlug={f.course} />

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className={`grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <Field label="Full name" id="eq-name" error={errors.name}>
          <input id="eq-name" className="input" value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
        </Field>
        <Field label="Mobile number" id="eq-phone" error={errors.phone}>
          <input id="eq-phone" className="input" value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" />
        </Field>
        <Field label="Email" id="eq-email" error={errors.email} optional>
          <input id="eq-email" type="email" className="input" value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" />
        </Field>
        <Field label="Course" id="eq-course" error={errors.course}>
          <select id="eq-course" className="input" value={f.course} onChange={set('course')}>
            <option value="">Select a course</option>
            {COURSES.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Message" id="eq-msg" optional>
        <textarea id="eq-msg" rows={compact ? 2 : 3} className="input resize-none" value={f.message} onChange={set('message')} placeholder="Any questions about the course?" />
      </Field>
      {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{err}</p>}
      <button className="btn-gold w-full !py-3.5" disabled={state === 'loading'}>
        {state === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Send Enquiry
      </button>
      <p className="text-center text-xs text-slate-400">We only use your details to contact you about courses.</p>
    </form>
  )
}

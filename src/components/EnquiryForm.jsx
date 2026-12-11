import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Send } from 'lucide-react'
import { COURSES, getCourse } from '../data/courses'
import { createEnquiry } from '../lib/store'
import { PHONE_RE, normalizePhone } from '../lib/phone'
import { waLink, courseWaMessage, GENERAL_WA, enquiryWaMessage, openWhatsApp } from '../lib/whatsapp'
import { WhatsAppIcon } from './Icon'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(f) {
  const e = {}
  if (!f.name || f.name.trim().length < 2) e.name = 'Please enter your full name'
  if (!PHONE_RE.test(normalizePhone(f.phone))) e.phone = 'Enter a valid 10-digit mobile number'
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

export function SuccessPanel({ title, text, courseSlug, waMessage }) {
  const c = getCourse(courseSlug)
  return (
    <div className="py-6 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50"><CheckCircle2 className="h-9 w-9 text-emerald-500" /></div>
      <h3 className="mt-4 font-display text-2xl font-bold text-navy">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-slate-soft">{text}</p>
      <a href={waLink(waMessage || (c ? courseWaMessage(c.name) : GENERAL_WA))} target="_blank" rel="noopener noreferrer" className="btn-wa mt-6">
        <WhatsAppIcon /> {waMessage ? 'Open WhatsApp again' : 'Continue on WhatsApp'}
      </a>
    </div>
  )
}

export default function EnquiryForm({ defaultCourse = '', source = 'Website', compact = false }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', course: defaultCourse, mode: '', message: '', consent: false })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')
  const [waMessage, setWaMessage] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  function submit(e) {
    e.preventDefault()
    const v = validateContact(f)
    if (!f.course) v.course = 'Please choose a course'
    if (!f.consent) v.consent = 'Please agree to the Privacy Policy to continue'
    setErrors(v)
    if (Object.keys(v).length) return
    // Send the enquiry to the institute's WhatsApp with all details filled in.
    const msg = enquiryWaMessage({ ...f, courseName: getCourse(f.course)?.name })
    openWhatsApp(waLink(msg))
    setWaMessage(msg)
    setState('done')
    // Also keep a copy (Supabase if configured, otherwise this browser) — never blocks the visitor.
    createEnquiry({ ...f, consent: undefined, source }).catch(() => {})
  }

  if (state === 'done')
    return <SuccessPanel title="Almost done!" text="WhatsApp has opened with your enquiry. Please press Send there and our counsellor will reply with course details and batch timings." courseSlug={f.course} waMessage={waMessage} />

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
        <Field label="Preferred learning mode" id="eq-mode" optional>
          <select id="eq-mode" className="input" value={f.mode} onChange={set('mode')}>
            <option value="">Select a mode</option>
            {['Classroom', 'Online', 'Hybrid'].map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Your message" id="eq-msg" optional>
        <textarea id="eq-msg" rows={compact ? 2 : 3} className="input resize-none" value={f.message} onChange={set('message')} placeholder="Any questions about the course?" />
      </Field>
      <div>
        <label className="flex items-start gap-3 text-sm text-slate-soft">
          <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-1 h-4 w-4 shrink-0 accent-royal" />
          <span>
            I agree to the <Link to="/privacy-policy" target="_blank" className="font-semibold text-royal underline">Privacy Policy</Link> of AJ Edutech Pvt Ltd and consent to the use of my personal information for responding to my course enquiry.
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-600" role="alert">{errors.consent}</p>}
      </div>
      <button className="btn-gold w-full !py-3.5">
        <Send className="h-4 w-4" />
        Submit Enquiry
      </button>
      <p className="text-center text-xs text-slate-400">Your enquiry opens in WhatsApp. We only use your details to contact you about courses.</p>
    </form>
  )
}

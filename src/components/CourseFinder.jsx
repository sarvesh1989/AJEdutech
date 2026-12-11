import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Bot, Check, Clock, RotateCcw, Sparkles, PhoneCall } from 'lucide-react'
import { QUESTIONS, recommend } from '../lib/recommend'
import { courseDuration } from '../data/courses'
import { waLink, enquiryWaMessage, openWhatsApp } from '../lib/whatsapp'
import { createEnquiry } from '../lib/store'
import { validateContact } from './EnquiryForm'
import Icon, { WhatsAppIcon } from './Icon'

function CallbackForm({ result, answers }) {
  const [f, setF] = useState({ name: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')
  const [waUrl, setWaUrl] = useState('')
  function submit(e) {
    e.preventDefault()
    const v = validateContact(f)
    setErrors(v)
    if (Object.keys(v).length) return
    const extra = `Course Finder: ${answers.who} · ${answers.interest} · ${answers.level} · goal ${answers.goal} · prefers ${answers.mode}`
    const url = waLink(enquiryWaMessage({ ...f, courseName: result.course.name, extra, message: 'Please call me for a free counselling session.' }))
    openWhatsApp(url)
    setWaUrl(url)
    setState('done')
    createEnquiry({ ...f, course: result.course.slug, source: 'Course Finder', mode: answers.mode, message: extra }).catch(() => {})
  }
  if (state === 'done')
    return (
      <p className="flex flex-wrap items-center gap-2 rounded-xl bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
        <Check className="h-4 w-4" /> WhatsApp has opened. Press Send there and a counsellor will call you.
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold underline">Open again</a>
      </p>
    )
  return (
    <form onSubmit={submit} noValidate className="rounded-xl border border-white/10 bg-white/5 p-4">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><PhoneCall className="h-4 w-4 text-gold" /> Get a free counselling call</p>
      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <div>
          <input aria-label="Your name" className="input !bg-white/95" placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          {errors.name && <p className="mt-1 text-xs text-red-300">{errors.name}</p>}
        </div>
        <div>
          <input aria-label="Mobile number" className="input !bg-white/95" inputMode="tel" placeholder="Mobile number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
          {errors.phone && <p className="mt-1 text-xs text-red-300">{errors.phone}</p>}
        </div>
        <button className="btn-gold">Request Call</button>
      </div>
    </form>
  )
}

export default function CourseFinder() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const done = step >= QUESTIONS.length
  const q = QUESTIONS[step]
  const result = done ? recommend(answers) : null

  const choose = (opt) => {
    setAnswers({ ...answers, [q.id]: opt })
    setStep(step + 1)
  }
  const reset = () => { setAnswers({}); setStep(0) }

  return (
    <div className="glass relative overflow-hidden p-6 shadow-[0_30px_80px_-30px_rgba(26,92,214,0.6)] sm:p-10">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-royal-2/30 blur-3xl" />
      <div className="relative">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold text-navy"><Bot className="h-6 w-6" /></span>
            <div>
              <p className="font-display font-bold text-white">AI Course Finder</p>
              <p className="text-xs text-white/55">{done ? 'Your result is ready' : `Question ${step + 1} of ${QUESTIONS.length}`}</p>
            </div>
          </div>
          {step > 0 && (
            <button onClick={done ? reset : () => setStep(step - 1)} className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white">
              {done ? <><RotateCcw className="h-4 w-4" /> Start over</> : <><ArrowLeft className="h-4 w-4" /> Back</>}
            </button>
          )}
        </div>
        <div className="mb-8 flex gap-1.5" aria-hidden="true">
          {QUESTIONS.map((_, i) => <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i < step ? 'bg-gold' : 'bg-white/15'}`} />)}
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
              {q.hint && <p className="text-sm font-medium text-gold/90">{q.hint}</p>}
              <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">{q.title}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {q.options.map((o) => (
                  <button
                    key={o}
                    onClick={() => choose(o)}
                    className={`group flex items-center justify-between rounded-xl border px-5 py-4 text-left font-medium transition ${answers[q.id] === o ? 'border-gold bg-gold/10 text-white' : 'border-white/10 bg-white/5 text-white/85 hover:border-gold/60 hover:bg-white/10'}`}
                  >
                    {o}
                    <span className="grid h-6 w-6 place-items-center rounded-full border border-white/20 transition group-hover:border-gold group-hover:bg-gold">
                      <Check className="h-3.5 w-3.5 text-navy opacity-0 group-hover:opacity-100" />
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <span className="eyebrow-dark"><Sparkles className="h-3.5 w-3.5" /> Your Recommended Course</span>
              <div className="mt-4 flex items-start gap-4">
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${result.course.accent}`}>
                  <Icon name={result.course.icon} className="h-7 w-7 text-white" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{result.course.name}</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm text-white/60"><Clock className="h-4 w-4" /> {courseDuration(result.course)} · {result.course.level}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div>
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gold">Why this matches you</p>
                  <ul className="space-y-2 text-sm text-white/75">
                    {result.reasons.map((r) => <li key={r} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{r}</li>)}
                    <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{result.modeNote}</li>
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gold">Skills you'll learn</p>
                  <div className="flex flex-wrap gap-2">
                    {result.course.skills.slice(0, 6).map((s) => <span key={s} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/85">{s}</span>)}
                  </div>
                  <p className="mt-4 text-xs text-white/50">Also worth a look: <Link className="text-gold hover:underline" to={`/courses/${result.alt.slug}`}>{result.alt.short}</Link></p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={`/courses/${result.course.slug}`} className="btn-gold">View Course</Link>
                <a
                  className="btn-wa"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={waLink(`Hello AJ Edutech, the Course Finder recommended the ${result.course.name} for me (${answers.who}, ${answers.level}, goal: ${answers.goal}, prefer ${answers.mode}). Please share batch details.`)}
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
              </div>
              <div className="mt-6"><CallbackForm result={result} answers={answers} /></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

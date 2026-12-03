import { Camera, MessageSquareQuote, Quote, Star, UserCheck } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { WhatsAppIcon } from './Icon'
import { getCourse } from '../data/courses'
import { SAMPLE_TESTIMONIALS, TESTIMONIALS } from '../data/testimonials'
import { waLink } from '../lib/whatsapp'

// Pre-filled WhatsApp message a past/current student fills in and sends with their photo.
const REVIEW_MSG = [
  'Hello AJ Edutech, I would like to share my experience.',
  '',
  'Name:',
  'Course:',
  'Batch (month/year):',
  'City:',
  'Now working as / doing (optional):',
  'Rating (1-5):',
  'My experience:',
  '',
  '(I am attaching my photo. I allow AJ Edutech to show my name, photo and review on its website.)',
].join('\n')

function Avatar({ t }) {
  if (t.photo)
    return <img src={t.photo} alt={t.name} width="56" height="56" loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-gold ring-offset-2" />
  const initials = t.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  return <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-royal to-navy font-display text-lg font-bold text-white ring-2 ring-gold ring-offset-2">{initials}</span>
}

function ShareInvite() {
  const steps = [
    { icon: MessageSquareQuote, t: 'Tap the button', d: 'WhatsApp opens with a short review form already typed.' },
    { icon: Camera, t: 'Fill it & add a photo', d: 'Your name, course, batch, city and a few lines about your experience.' },
    { icon: UserCheck, t: 'We publish it', d: 'Your story appears here to help new students choose the right course.' },
  ]
  return (
    <Reveal className="bg-hero relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-8 sm:p-12">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Quote className="h-10 w-10 text-gold" />
          <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">Studied at AJ Edutech? <span className="text-gold">Share your story.</span></h3>
          <p className="mt-3 text-white/70">Your experience helps the next student decide. It takes two minutes on WhatsApp.</p>
          <a href={waLink(REVIEW_MSG)} target="_blank" rel="noopener noreferrer" className="btn-wa mt-7 !px-6 !py-3.5">
            <WhatsAppIcon /> Share my experience
          </a>
        </div>
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={s.t} className="glass flex items-start gap-4 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold"><s.icon className="h-5 w-5" /></span>
              <div>
                <p className="font-display font-bold text-white"><span className="text-gold">{i + 1}.</span> {s.t}</p>
                <p className="text-sm text-white/60">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  )
}

export default function Testimonials() {
  // Real testimonials always win. Samples appear only in the local dev server, never on the live site.
  const sample = !TESTIMONIALS.length && SAMPLE_TESTIMONIALS.length > 0
  const items = TESTIMONIALS.length ? TESTIMONIALS : SAMPLE_TESTIMONIALS
  const has = items.length > 0
  return (
    <section className="bg-white py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Student Testimonials"
          title={has ? 'What our students say' : 'Student testimonials are coming soon'}
          text={has ? undefined : 'We only show real reviews from real AJ Edutech students. Studied with us? Be the first to share yours.'}
        />
        {sample && (
          <p className="mx-auto -mt-6 mb-8 max-w-2xl rounded-xl bg-amber-50 px-4 py-2.5 text-center text-sm text-amber-900">
            <b>Preview only:</b> these are sample cards for design. They are hidden on the live site until real student testimonials are added.
          </p>
        )}
        {has ? (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((t, i) => (
                <Reveal key={t.name + i} delay={(i % 3) * 0.06} className="card relative flex flex-col p-7">
                  {sample && <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Sample</span>}
                  <Quote className="h-9 w-9 text-gold" />
                  {t.rating > 0 && (
                    <div className="mt-4 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={`h-4 w-4 ${s <= t.rating ? 'fill-gold text-gold' : 'text-slate-200'}`} />)}
                    </div>
                  )}
                  <p className="mt-3 flex-1 leading-relaxed text-ink/80">“{t.quote}”</p>
                  <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-5">
                    <Avatar t={t} />
                    <div>
                      <p className="font-display font-bold text-navy">{t.name}</p>
                      <p className="text-sm text-royal">{getCourse(t.course)?.short}</p>
                      {t.detail && <p className="text-xs text-slate-soft">{t.detail}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-center text-slate-soft">
              Studied with us?{' '}
              <a href={waLink(REVIEW_MSG)} target="_blank" rel="noopener noreferrer" className="font-semibold text-royal hover:underline">Share your experience on WhatsApp →</a>
            </p>
          </>
        ) : (
          <ShareInvite />
        )}
      </div>
    </section>
  )
}

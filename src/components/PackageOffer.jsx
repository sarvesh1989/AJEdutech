import { Check, Sparkles, Tag } from 'lucide-react'
import Reveal from './Reveal'
import { WhatsAppIcon } from './Icon'
import { PACKAGE_FEES } from '../data/site'
import { PACKAGE_COURSES as COURSES, SEPARATE_COURSES, LENGTH_LABEL, formatINR } from '../data/courses'
import { waLink } from '../lib/whatsapp'

// All-courses package: package price vs. the total of the individual course fees.
export default function PackageOffer() {
  const plans = Object.entries(PACKAGE_FEES).map(([m, price]) => {
    const total = COURSES.reduce((sum, c) => sum + c.fees[m], 0)
    return { m, price, total, save: total - price, pct: Math.round(((total - price) / total) * 100) }
  })

  return (
    <div className="bg-hero relative mt-20 overflow-hidden rounded-[32px] px-5 py-14 sm:px-10" id="package-offer">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />
      <div className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow-dark"><Sparkles className="h-3.5 w-3.5" /> Special Package Offer</span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            All {COURSES.length} IT courses, <span className="text-gold">one package price</span>
          </h2>
          <p className="mt-3 text-white/65">AI, Programming, Web Designing, Digital Marketing and Social Media — together for one price, online or offline.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const best = p.m === '6'
            return (
              <Reveal key={p.m} delay={i * 0.1}>
                <div className={`relative flex h-full flex-col rounded-3xl bg-white p-7 transition duration-300 hover:-translate-y-1.5 ${best ? 'ring-4 ring-gold shadow-[0_24px_60px_-20px_rgba(255,210,31,0.55)] lg:-mt-3' : 'shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)]'}`}>
                  {best && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-navy shadow">Best value</span>}
                  <div className="flex items-center justify-between">
                    <p className="font-display text-lg font-extrabold text-navy">{LENGTH_LABEL[p.m]} Package</p>
                    <span className="inline-flex animate-pulse items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600 ring-1 ring-red-500/20"><Tag className="h-3 w-3" /> {p.pct}% OFF</span>
                  </div>

                  <div className="shine relative mt-5 overflow-hidden rounded-2xl bg-mist p-5">
                    <p className="text-sm text-slate-soft">Total of individual fees <s className="ml-1 font-semibold text-slate-400">{formatINR(p.total)}</s></p>
                    <p className="mt-1 font-display text-4xl font-extrabold text-royal sm:text-[42px]">{formatINR(p.price)}</p>
                    <p className="mt-2 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700 ring-1 ring-emerald-600/15">You save {formatINR(p.save)}</p>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-navy">What you’ll learn in {LENGTH_LABEL[p.m].toLowerCase()}</p>
                  <ul className="mt-3 flex-1 space-y-3 text-sm">
                    {COURSES.map((c) => (
                      <li key={c.slug} className="flex gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <div className="flex-1">
                          <div className="flex items-baseline gap-2">
                            <span className="flex-1 font-semibold text-ink">{c.short}</span>
                            <s className="text-xs text-slate-400">{formatINR(c.fees[p.m])}</s>
                          </div>
                          <p className="mt-0.5 text-xs leading-snug text-slate-soft">{c.coverage[p.m]}</p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(`Hello AJ Edutech, I am interested in the ${LENGTH_LABEL[p.m]} all-courses package (${formatINR(p.price)}). Please share batch details.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 w-full !py-3.5 ${best ? 'btn-gold' : 'btn-blue'}`}
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Book this package
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
        <p className="relative mt-8 text-center text-xs text-white/50">Package fee is the same for online and offline batches.{SEPARATE_COURSES.length > 0 && ` ${SEPARATE_COURSES.map((c) => c.short).join(', ')} is not included in the package — its fee is separate.`}</p>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, MapPin, Phone } from 'lucide-react'
import Icon from './Icon'
import Reveal from './Reveal'
import { COURSES } from '../data/courses'
import { SITE } from '../data/site'

// Tile order and labels. `isNew` adds the NEW tag.
const TILES = [
  { slug: 'artificial-intelligence', label: 'AI Course' },
  { slug: 'social-media-marketing', label: 'Social Media Course' },
  { slug: 'digital-marketing', label: 'Digital Marketing Course' },
  { slug: 'programming-development', label: 'Programming Course' },
  { slug: 'web-designing', label: 'Web Designing Course' },
  { slug: 'laptop-repair', label: 'Laptop Repair Course', isNew: true },
]

export default function BrandBanner() {
  const tiles = TILES.map((t) => ({ ...t, course: COURSES.find((c) => c.slug === t.slug) })).filter((t) => t.course)
  return (
    <section className="bg-hero relative overflow-hidden border-t border-white/10 py-16 sm:py-20">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-royal-2/30 blur-3xl" aria-hidden="true" />

      <div className="container-x relative">
        {/* Title */}
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[56px]">
            AJ EDUTECH <span className="text-gold">PRIVATE LIMITED</span>
          </h2>
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white/70 sm:text-sm">
            <BadgeCheck className="h-4 w-4 text-gold" /> <span className="font-bold text-gold">{SITE.approval.label}</span> {SITE.approval.text}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-gold sm:block" aria-hidden="true" />
            <span className="eyebrow-dark !text-xs sm:!text-sm">Empowering Education for a Better Tomorrow</span>
            <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-gold sm:block" aria-hidden="true" />
          </div>
        </Reveal>

        {/* Course tiles */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.05}>
              <Link
                to={`/courses/${t.slug}`}
                className={`glass group relative flex h-full flex-col items-center justify-center gap-3 px-3 pb-5 pt-6 text-center transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white/10 ${
                  t.isNew ? '!border-gold/60 shadow-[0_0_0_1px_rgba(255,210,31,0.25),0_18px_40px_-16px_rgba(255,210,31,0.45)]' : ''
                }`}
              >
                {t.isNew && (
                  <span className="absolute -right-2 -top-2.5 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-navy shadow-md">NEW</span>
                )}
                <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${t.course.accent} shadow-lg transition group-hover:scale-110`}>
                  <Icon name={t.course.icon} className="h-7 w-7 text-white" />
                </span>
                <span className="font-display text-sm font-bold leading-tight text-white sm:text-base">{t.label}</span>
                <ArrowRight className="h-4 w-4 text-gold opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Address + phones */}
        <Reveal className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="glass flex items-center gap-4 px-5 py-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold/15"><MapPin className="h-6 w-6 text-gold" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{SITE.addressLabel}</p>
              <p className="font-display text-base font-bold text-white sm:text-lg">{SITE.address}</p>
            </div>
          </div>
          <div className="glass flex items-center gap-4 !border-gold/40 px-5 py-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold"><Phone className="h-6 w-6 text-navy" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Call us</p>
              <div className="flex flex-wrap gap-x-5">
                {SITE.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="font-display text-lg font-bold text-white hover:text-gold sm:text-xl">{p}</a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

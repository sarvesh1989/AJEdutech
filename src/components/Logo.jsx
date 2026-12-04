import { Link } from 'react-router-dom'
import { BadgeCheck } from 'lucide-react'
import { SITE } from '../data/site'

// Brand logo: the AJ EDUTECH emblem (cap, globe, stars, ™ — from the official logo artwork)
// with the company name set as real text beside it, matching the logo's layout.
//   variant="mark": header — emblem + name.
//   variant="full": footer / admin login — adds the "Approved by: Ministry of Corporate Affairs" line.
// The emblem has a white background, so on dark sections the logo sits on a white card.
const EMBLEM = { src: '/logo-emblem-360.webp', srcSet: '/logo-emblem-360.webp 360w, /logo-emblem.webp 745w', w: 745, h: 515 }

export default function Logo({ variant = 'mark', dark = false, small = false, className = '' }) {
  const full = variant === 'full'
  const card = dark || full
  return (
    <Link
      to="/"
      aria-label={`${SITE.name} — home`}
      className={`flex shrink-0 flex-col ${card ? `rounded-2xl bg-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] ${small ? 'px-2.5 py-1.5' : 'px-3 py-2'}` : ''} ${full ? 'w-fit gap-2 p-3' : ''} ${className}`}
    >
      <span className="flex items-center gap-2.5">
        <img
          src={EMBLEM.src}
          srcSet={EMBLEM.srcSet}
          sizes={full ? '120px' : '80px'}
          alt=""
          width={EMBLEM.w}
          height={EMBLEM.h}
          className={`${full ? 'h-[68px]' : small ? 'h-9' : 'h-11 sm:h-[52px]'} w-auto`}
          decoding="async"
        />
        <span className={`self-stretch w-px bg-navy/80 ${full ? 'my-1' : 'my-1.5'}`} aria-hidden="true" />
        <span className="flex flex-col leading-none">
          <span className={`whitespace-nowrap font-display font-extrabold tracking-tight text-navy ${full ? 'text-[19px]' : small ? 'text-[15px]' : 'text-[17px] sm:text-xl'}`}>AJ EDUTECH</span>
          <span className={`mt-1 flex items-center gap-1.5 whitespace-nowrap font-display font-bold uppercase text-navy ${full ? 'text-[10px] tracking-[0.2em]' : small ? 'text-[8px] tracking-[0.16em]' : 'text-[9px] tracking-[0.2em] sm:text-[10px]'}`}>
            <span className="h-0.5 w-2.5 rounded-full bg-gold-2" aria-hidden="true" />
            Private Limited
            <span className="h-0.5 w-2.5 rounded-full bg-gold-2" aria-hidden="true" />
          </span>
          {/* Header logo: compact approval line under the name */}
          {!full && !small && (
            <span className="mt-1.5 inline-flex w-fit items-center gap-1 whitespace-nowrap rounded-full bg-navy px-2 py-[3px] text-[8px] font-semibold text-white sm:text-[9px]">
              <BadgeCheck className="h-2.5 w-2.5 shrink-0 text-gold sm:h-3 sm:w-3" />
              <span className="font-bold text-gold">{SITE.approval.label}</span> {SITE.approval.text}
            </span>
          )}
        </span>
      </span>
      {full && (
        <span className="flex w-0 min-w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-gold bg-navy px-3 py-1 text-center text-[11px] font-semibold leading-snug text-white">
          <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-gold" />
          <span><span className="font-bold text-gold">{SITE.approval.label}</span> {SITE.approval.text}</span>
        </span>
      )}
    </Link>
  )
}

import { useEffect, useId, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

// Round "course length" seal: circular text on a spinning ring, a counter-spinning
// dashed ring, and a number that counts up when the badge scrolls into view.
export default function DurationBadge({ value, unit, className = '' }) {
  const id = useId().replace(/:/g, '')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  // Starts at the real value (so it is never stuck at 0); counts up from 0 once in view.
  const [n, setN] = useState(value)

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, value, { duration: 1.2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, reduce, value])

  const ring = `COURSE LENGTH • ${value} ${unit.toUpperCase()} • ONLINE • OFFLINE • `

  return (
    <div ref={ref} className={`relative aspect-square w-full max-w-[260px] ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id={`ring-${id}`} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <circle cx="100" cy="100" r="97" fill="white" className="drop-shadow-sm" />
        <circle cx="100" cy="100" r="96" fill="none" stroke="var(--color-royal)" strokeWidth="2.5" />
        <circle cx="100" cy="100" r="91" fill="none" stroke="var(--color-royal)" strokeOpacity=".18" strokeWidth="1" />
        <g className="ring-spin">
          <text fill="var(--color-royal)" fontSize="12.5" fontWeight="800" letterSpacing="1.5" fontFamily="var(--font-display)">
            <textPath href={`#ring-${id}`} textLength="498" lengthAdjust="spacing">{ring}</textPath>
          </text>
        </g>
        <g className="ring-spin-rev">
          <circle cx="100" cy="100" r="68" fill="none" stroke="var(--color-royal)" strokeOpacity=".45" strokeWidth="1" strokeDasharray="2 4" />
          <circle cx="100" cy="32" r="2.5" fill="var(--color-gold-2)" />
        </g>
      </svg>
      {/* Inner disc */}
      <div className="absolute inset-[22%] grid place-items-center rounded-full bg-gradient-to-b from-white to-mist text-center shadow-[inset_0_2px_6px_rgba(7,26,61,0.08),0_10px_24px_-10px_rgba(11,69,168,0.35)]">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-soft sm:text-[10px]">Course Length</p>
          <p className="whitespace-nowrap font-display text-[26px] font-extrabold leading-tight text-royal">
            <span className="tabular-nums">{n}</span> {unit}
          </p>
          <div className="mx-auto my-1.5 h-px w-16 bg-royal/15" />
          <p className="text-[10px] font-medium text-slate-soft sm:text-[11px]">Online &amp; Offline</p>
        </div>
      </div>
    </div>
  )
}

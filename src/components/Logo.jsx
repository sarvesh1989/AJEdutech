import { Link } from 'react-router-dom'

// variant="mark": "AJ EDUTECH" wordmark with a transparent background (WebP) — navbar/sidebar.
// variant="full": the complete framed logo with tagline — footer / login page.
const SRC = {
  mark: { src: '/logo-mark-480.webp', srcSet: '/logo-mark-480.webp 480w, /logo-mark.webp 1000w', w: 1000, h: 440 },
  full: { src: '/logo-640.jpg', srcSet: '/logo-640.jpg 640w, /logo.jpg 1280w', w: 1280, h: 739 },
}

export default function Logo({ variant = 'mark', dark = false, className = 'h-11 sm:h-12' }) {
  const s = SRC[variant]
  const img = (
    <img
      src={s.src}
      srcSet={s.srcSet}
      sizes={variant === 'mark' ? '140px' : '320px'}
      alt="AJ Edutech — Learn Today • Build Skills • Create Tomorrow"
      width={s.w}
      height={s.h}
      className={`${className} w-auto object-contain ${variant === 'full' ? 'rounded-2xl' : ''}`}
      decoding="async"
    />
  )
  return (
    <Link to="/" className="flex shrink-0 items-center" aria-label="AJ Edutech home">
      {/* The mark has white lettering, so on light backgrounds it sits on a navy badge. */}
      {dark || variant === 'full' ? img : <span className="flex rounded-xl bg-navy px-2.5 py-0.5 shadow-[0_6px_16px_-8px_rgba(7,26,61,0.7)]">{img}</span>}
    </Link>
  )
}

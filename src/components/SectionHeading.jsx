import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, dark = false, center = true }) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className={dark ? 'eyebrow-dark' : 'eyebrow'}>{eyebrow}</span>}
      <h2 className={`mt-4 text-3xl font-extrabold sm:text-4xl lg:text-[44px] lg:leading-[1.1] ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {text && <p className={`mt-4 text-base sm:text-lg ${dark ? 'text-white/65' : 'text-slate-soft'}`}>{text}</p>}
    </Reveal>
  )
}

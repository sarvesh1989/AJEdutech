import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="relative overflow-hidden bg-mist pb-16 pt-36">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-royal/10 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
      <div className="container-x relative text-center">
        <Reveal>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-navy sm:text-5xl">{title}</h1>
          {text && <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-soft">{text}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  )
}

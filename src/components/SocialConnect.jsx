import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { SOCIAL_ICONS, SOCIAL_STYLES } from './Icon'
import { SITE } from '../data/site'

// "Connect with us" band: one card per social platform, in that platform's colours.
export default function SocialConnect() {
  return (
    <section className="bg-hero relative overflow-hidden py-24" id="connect">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-[#DD2A7B]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-[#1877F2]/25 blur-3xl" />
      <div className="container-x relative">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow-dark">Stay Connected</span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
            Connect with <span className="text-gold">{SITE.shortName}</span>
          </h2>
          <p className="mt-3 font-display text-lg font-semibold text-gold/90">{SITE.mission}</p>
          <p className="mt-4 text-base text-white/65 sm:text-lg">
            Get the latest updates on our courses, technology, skill development, admissions and career opportunities.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {SITE.socials.map((s, i) => {
            const I = SOCIAL_ICONS[s.name]
            const st = SOCIAL_STYLES[s.name]
            return (
              <Reveal key={s.name} delay={i * 0.08}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/10"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${st.bg}`} />
                  <div className="flex items-center gap-4">
                    <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-lg transition duration-300 group-hover:scale-110 ${st.bg}`}>
                      <I className="h-7 w-7" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-lg font-bold text-white">{s.name}</p>
                      <p className="truncate text-sm text-white/55">{s.handle}</p>
                    </div>
                  </div>
                  <p className="mt-5 flex-1 text-sm text-white/70">{s.blurb}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                    {s.cta} on {s.name}
                    <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-10 text-center text-sm text-white/60">
          🙏 Follow, Like, Share and Support us — let's learn, grow and build a brighter future together.
        </Reveal>
      </div>
    </section>
  )
}

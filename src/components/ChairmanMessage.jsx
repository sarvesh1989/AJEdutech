import { Quote } from 'lucide-react'
import Reveal from './Reveal'

export default function ChairmanMessage({ className = 'bg-white py-24' }) {
  return (
    <section className={className} id="chairman">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-gold" aria-hidden="true" />
          <img
            src="/chairman.jpg"
            alt="Dr. Amarjeet Singh Randhawa, Chairman of AJ Edutech Private Limited"
            width="900"
            height="900"
            loading="lazy"
            className="relative aspect-square w-full rounded-3xl object-cover shadow-[0_24px_48px_-20px_rgba(7,26,61,0.45)]"
          />
          <div className="absolute -bottom-8 left-6 rounded-2xl bg-navy px-5 py-3 text-white shadow-lg">
            <p className="font-display text-sm font-bold">Dr. Amarjeet Singh Randhawa</p>
            <p className="text-xs text-gold">Chairman, AJ Edutech Private Limited</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-6 lg:mt-0">
          <span className="eyebrow">Message from the Chairman</span>
          <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
            Education that builds careers
          </h2>
          <div className="relative mt-6 space-y-4 text-base leading-relaxed text-slate-soft sm:text-lg">
            <Quote className="absolute -left-2 -top-3 h-10 w-10 -translate-x-full text-gold/60 max-lg:hidden" aria-hidden="true" />
            <p>
              At AJ EDUTECH, we believe that education is not just about earning qualifications; it is about building
              skills, confidence, and successful careers.
            </p>
            <p>
              Our vision is to empower students with industry-oriented training, practical knowledge, and modern
              learning opportunities that prepare them for the challenges of the professional world.
            </p>
            <p>
              We are committed to delivering quality education, developing future-ready professionals, and creating
              meaningful career opportunities for every student.
            </p>
          </div>
          <div className="mt-7 rounded-2xl border-l-4 border-gold bg-mist px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-royal">Our Mission</p>
            <p className="mt-1 font-display text-lg font-bold text-navy">
              Empowering Youth. Building Skills. Creating Futures.
            </p>
          </div>
          <div className="mt-7">
            <p className="italic text-slate-soft">With Best Wishes,</p>
            <p className="mt-1 font-display text-lg font-bold text-navy">Dr. Amarjeet Singh Randhawa</p>
            <p className="text-sm text-slate-soft">Chairman, AJ EDUTECH PRIVATE LIMITED</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

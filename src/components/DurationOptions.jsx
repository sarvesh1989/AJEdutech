import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import DurationBadge from './DurationBadge'
import { DURATIONS, SITE } from '../data/site'

export default function DurationOptions({ className = 'bg-white py-24' }) {
  return (
    <section className={className} id="course-length">
      <div className="container-x">
        <SectionHeading
          eyebrow="Course Length"
          title="Choose your course length"
          text={`Every course runs both online and offline (at our ${SITE.campusCity} campus, ${SITE.campus}) — pick a 4-month, 6-month or 1-year program.`}
        />
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {DURATIONS.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.1} className={`group flex flex-col items-center text-center ${i === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
              <div className="floaty w-full max-w-[260px]" style={{ animationDelay: `${i * -2}s` }}>
                <DurationBadge value={d.value} unit={d.unit} className="transition duration-500 group-hover:scale-105" />
              </div>
              <h3 className="mt-7 text-xl font-bold text-navy">{d.title}</h3>
              <p className="mt-2 max-w-xs text-sm text-slate-soft">{d.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/contact" className="btn-blue">Ask about batches <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  )
}

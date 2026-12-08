import { Link } from 'react-router-dom'
import { ArrowRight, Cpu } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import DurationBadge from './DurationBadge'
import PackageOffer from './PackageOffer'
import { DURATIONS, SITE } from '../data/site'
import { PACKAGE_COURSES, SEPARATE_COURSES } from '../data/courses'
import CourseFeeRow from './CourseFeeRow'

export default function DurationOptions({ className = 'bg-white py-24' }) {
  return (
    <section className={className} id="course-length">
      <div className="container-x">
        <SectionHeading
          eyebrow="Course Length"
          title="Choose your course length &amp; fee"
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
        {/* Course-wise fees */}
        <div className="mt-20" id="fees">
          <Reveal className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Course-wise Fees</span>
              <h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">Fees for each course</h2>
            </div>
            <p className="text-sm text-slate-soft">Same fee online or offline · Tap a course for full details</p>
          </Reveal>
          <div className="space-y-3">
            {PACKAGE_COURSES.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.05}><CourseFeeRow course={c} /></Reveal>
            ))}
          </div>

          {/* Hardware course: priced separately */}
          {SEPARATE_COURSES.length > 0 && (
            <Reveal className="mt-10 rounded-3xl border-2 border-dashed border-emerald-500/40 bg-emerald-50/50 p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center gap-3 px-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"><Cpu className="h-3.5 w-3.5" /> Hardware Course</span>
                <p className="text-sm font-medium text-emerald-900">Priced separately — not part of the package offer below.</p>
              </div>
              <div className="space-y-3">
                {SEPARATE_COURSES.map((c) => <CourseFeeRow key={c.slug} course={c} tone="emerald" />)}
              </div>
            </Reveal>
          )}
        </div>

        <PackageOffer />
        <div className="mt-12 text-center">
          <Link to="/contact" className="btn-blue">Ask about batches & fees <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import CourseArt from './CourseArt'
import { WhatsAppIcon } from './Icon'
import { courseDuration } from '../data/courses'
import { waLink, courseWaMessage } from '../lib/whatsapp'

export default function CourseCard({ course }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(11,69,168,0.45)]">
      <Link to={`/courses/${course.slug}`} tabIndex={-1} aria-hidden="true">
        <CourseArt course={course} />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-soft">
          <Clock className="h-3.5 w-3.5 text-royal" /> {courseDuration(course)} · {course.level}
        </div>
        <h3 className="font-display text-xl font-bold text-navy">
          <Link to={`/courses/${course.slug}`} className="hover:text-royal">{course.short}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-soft">{course.tagline}</p>
        <div className="mt-5 flex items-center gap-2">
          <Link to={`/courses/${course.slug}`} className="btn-blue flex-1 !py-2.5">
            View Details <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a href={waLink(courseWaMessage(course.name))} target="_blank" rel="noopener noreferrer" className="btn-outline !px-3.5 !py-2.5" aria-label={`Enquire about ${course.short} on WhatsApp`}>
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Enquire
          </a>
        </div>
      </div>
    </article>
  )
}

import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import PageHero from '../components/PageHero'
import CourseCard from '../components/CourseCard'
import Reveal from '../components/Reveal'
import DurationOptions from '../components/DurationOptions'
import { COURSES } from '../data/courses'
import { AdmissionCTA } from './Home'
import { useSeo } from '../lib/seo'

export default function Courses() {
  useSeo({ title: 'Courses', description: 'Explore AJ Edutech courses — AI, Programming, Web Designing, Digital Marketing, Social Media Marketing and Laptop & Chip-Level Repair.' })
  return (
    <>
      <PageHero eyebrow="All Courses" title="Professional courses for in-demand skills" text="Practical programs with structured curricula, real projects and mentor support.">
        <Link to="/course-finder" className="btn-blue mt-8"><Compass className="h-4 w-4" /> Not sure? Try the Course Finder</Link>
      </PageHero>
      <section className="bg-mist pb-24">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c, i) => <Reveal key={c.slug} delay={i * 0.05}><CourseCard course={c} /></Reveal>)}
        </div>
      </section>
      <DurationOptions />
      <AdmissionCTA />
    </>
  )
}

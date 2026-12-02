import CourseFinder from '../components/CourseFinder'
import Reveal from '../components/Reveal'
import { useSeo } from '../lib/seo'

export default function CourseFinderPage() {
  useSeo({ title: 'AI Course Finder', description: 'Answer 5 quick questions and get a personalised course recommendation from AJ Edutech.' })
  return (
    <section className="bg-hero relative min-h-screen overflow-hidden pb-24 pt-36">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container-x relative max-w-4xl">
        <Reveal className="mb-10 text-center">
          <span className="eyebrow-dark">🤖 AI Course Finder</span>
          <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">Find the right course for <span className="text-gold">your future</span></h1>
          <p className="mx-auto mt-4 max-w-xl text-white/65">5 quick questions. One personalised recommendation.</p>
        </Reveal>
        <CourseFinder />
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import PageHero from '../components/PageHero'
import { useSeo } from '../lib/seo'

// Blog topics planned — posts will come from the `blog_posts` table once written.
const UPCOMING = [
  { t: 'How to start learning AI as a complete beginner', c: 'Artificial Intelligence' },
  { t: 'C vs C++ vs Python: which language should you learn first?', c: 'Programming' },
  { t: 'SEO basics every small business owner should know', c: 'Digital Marketing' },
  { t: 'Building your first portfolio website, step by step', c: 'Web Designing' },
  { t: 'Chip-level laptop repair: how technicians trace a no-power fault', c: 'Laptop & Chip-Level Repair' },
  { t: 'Instagram Reels strategy for local brands', c: 'Social Media' },
]

export default function Blog() {
  useSeo({ title: 'Blog', description: 'Guides and articles on AI, programming, web design, digital marketing and technology careers.' })
  return (
    <>
      <PageHero eyebrow="Blog" title="Guides & learning resources" text="Articles on technology skills, careers and practical learning — coming soon." />
      <section className="bg-mist pb-24">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {UPCOMING.map((p) => (
            <article key={p.t} className="card p-7">
              <div className="flex items-center justify-between">
                <span className="chip">{p.c}</span>
                <span className="text-xs font-semibold text-amber-700">Coming soon</span>
              </div>
              <BookOpen className="mt-6 h-7 w-7 text-royal/40" />
              <h2 className="mt-3 font-display text-lg font-bold text-navy">{p.t}</h2>
            </article>
          ))}
        </div>
        <p className="mt-12 text-center text-slate-soft">Want course guidance right now? <Link to="/course-finder" className="font-semibold text-royal hover:underline">Try the Course Finder →</Link></p>
      </section>
    </>
  )
}

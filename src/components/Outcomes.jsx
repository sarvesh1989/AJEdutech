import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { getCourse } from '../data/courses'

// What a student can actually do after each course — taken from each course's curriculum and projects.
const OUTCOMES = [
  { slug: 'artificial-intelligence', points: ['Build and train your own machine-learning models', 'Build LLM-based assistants and AI agents', 'Deploy an AI-powered web application'] },
  { slug: 'programming-development', points: ['Write programs in C, C++ and Python', 'Build a complete web app with Django', 'Create and test your own REST API'] },
  { slug: 'web-designing', points: ['Design responsive websites from scratch', 'Add interactivity with JavaScript', 'Publish your own portfolio website online'] },
  { slug: 'digital-marketing', points: ['Rank a website on Google with SEO', 'Run Google and Meta ad campaigns', 'Track results in an analytics dashboard'] },
  { slug: 'social-media-marketing', points: ['Plan a 30-day content calendar', 'Edit reels and design posts in Canva', 'Run and report on paid social ads'] },
  { slug: 'laptop-repair', points: ['Diagnose and repair a dead / no-power motherboard', 'Replace ICs and MOSFETs and reprogram a BIOS chip', 'Run your own laptop repair service desk'] },
]

export default function Outcomes() {
  return (
    <section className="bg-mist py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Real Skills, Real Results" title="What you'll be able to do" text="Every course ends with practical skills you can show, not just a certificate." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {OUTCOMES.map((o, i) => {
            const c = getCourse(o.slug)
            if (!c) return null
            return (
              <Reveal key={o.slug} delay={i * 0.05} className="card group flex flex-col p-7 transition hover:-translate-y-1">
                <div className="flex items-center gap-3">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${c.accent} shadow-md`}>
                    <Icon name={c.icon} className="h-6 w-6 text-white" />
                  </span>
                  <p className="font-display text-lg font-bold leading-tight text-navy">{c.short}</p>
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-soft">After this course you can</p>
                <ul className="mt-3 flex-1 space-y-2.5">
                  {o.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-ink/80"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-2" />{p}</li>
                  ))}
                </ul>
                <Link to={`/courses/${o.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
                  View curriculum <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

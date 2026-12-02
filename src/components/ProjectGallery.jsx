import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import ProjectVisual from './ProjectVisual'
import { PROJECTS, PROJECT_FILTERS } from '../data/projects'

export default function ProjectGallery({ limit }) {
  const [filter, setFilter] = useState('All')
  const list = PROJECTS.filter((p) => filter === 'All' || p.category === filter).slice(0, limit || undefined)

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter projects">
        {PROJECT_FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === f ? 'bg-navy text-white shadow-lg' : 'bg-white text-ink/70 ring-1 ring-slate-200 hover:text-royal'}`}
          >
            {f === 'All' ? 'All Projects' : f}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article
              layout
              key={p.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="card group overflow-hidden"
            >
              <div className="h-48 transition duration-500 group-hover:scale-[1.02]">
                <ProjectVisual type={p.visual} />
              </div>
              <div className="p-6">
                <span className="chip">{p.category}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">{p.title}</h3>
                <p className="mt-1.5 text-sm text-slate-soft">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => <span key={t} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-ink/70">{t}</span>)}
                </div>
                <Link to={`/courses/${p.course}`} className="mt-4 inline-block text-sm font-semibold text-royal hover:underline">Learn this in the course →</Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

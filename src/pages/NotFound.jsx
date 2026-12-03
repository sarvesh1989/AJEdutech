import { Link } from 'react-router-dom'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'This page could not be found. Explore AJ Edutech courses or go back to the home page.' })
  return (
    <section className="bg-hero grid min-h-[80vh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="font-display text-8xl font-extrabold text-gold">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white">This page doesn't exist</h1>
        <p className="mt-2 text-white/60">The link may be broken or the page may have moved.</p>
        <div className="mt-8 flex justify-center gap-3"><Link to="/" className="btn-gold">Go home</Link><Link to="/courses" className="btn-ghost">View courses</Link></div>
      </div>
    </section>
  )
}

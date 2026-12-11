import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { SocialIconLinks } from './Icon'
import { SITE } from '../data/site'
import { COURSES } from '../data/courses'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="full" dark />
          {SITE.cin && <p className="mt-3 text-xs text-gold/90">CIN: {SITE.cin}</p>}
          <p className="mt-5 max-w-xs text-sm text-white/60">Practical, project-based training in AI, programming, web, digital marketing and chip-level laptop repair.</p>
          <p className="mt-3 max-w-xs text-sm italic text-gold/90">{SITE.mission}</p>
          <h3 className="mb-3 mt-6 text-sm font-semibold uppercase tracking-widest text-gold">Follow us</h3>
          <SocialIconLinks />
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Courses</h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            {COURSES.map((c) => (
              <li key={c.slug}><Link className="hover:text-white" to={`/courses/${c.slug}`}>{c.short}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Explore</h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            {[['/course-finder', 'AI Course Finder'], ['/projects', 'Student Projects'], ['/about', 'About Us'], ['/blog', 'Blog'], ['/faq', 'FAQ'], ['/contact', 'Contact']].map(([to, l]) => (
              <li key={to}><Link className="hover:text-white" to={to}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Contact</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-gold" /><span className="flex flex-col">{SITE.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-white">{p}</a>)}</span></li>
            <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-gold" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-gold" /><span><span className="block font-semibold text-white">{SITE.addressLabel}</span>{SITE.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4"><Link className="hover:text-white" to="/privacy-policy">Privacy Policy</Link><Link className="hover:text-white" to="/terms">Terms &amp; Conditions</Link><Link className="hover:text-white" to="/refund-policy">Refund &amp; Cancellation Policy</Link><span>Learn Today • Build Skills • Create Tomorrow</span></p>
        </div>
      </div>
    </footer>
  )
}

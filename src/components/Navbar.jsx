import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { SocialIconLinks } from './Icon'
import { NAV } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  // Header is always white so the logo (on its navy badge) stands out on every page.
  const solid = true

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])

  const link = ({ isActive }) =>
    `whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition ${
      solid
        ? isActive ? 'text-royal' : 'text-ink/75 hover:text-royal'
        : isActive ? 'text-gold' : 'text-white/80 hover:text-white'
    }`

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b border-slate-200/70 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-[0_8px_24px_-12px_rgba(7,26,61,0.25)]' : ''}`}>
      <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main">
        <Logo dark={!solid} />
        <div className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/' || n.to === '/courses'} className={link}>
              {n.label}
            </NavLink>
          ))}
        </div>
        <div className="ml-auto hidden items-center gap-2 lg:flex xl:ml-0">
          {/* Hidden on mid-size screens (the "Courses" menu link covers it) so the menu fits on one line */}
          <Link to="/courses" className={`whitespace-nowrap xl:hidden 2xl:inline-flex ${solid ? 'btn-outline !py-2.5' : 'btn-ghost !py-2.5'}`}>Explore Courses</Link>
          <Link to="/contact" className="btn-gold whitespace-nowrap !py-2.5">Contact Us <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <button
          className={`rounded-lg p-2 xl:hidden ${solid ? 'text-navy' : 'text-white'}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white xl:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end className={({ isActive }) => `rounded-lg px-3 py-3 font-medium ${isActive ? 'bg-mist text-royal' : 'text-ink'}`}>
                {n.label}
              </NavLink>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link to="/courses" className="btn-outline">Explore Courses</Link>
              <Link to="/contact" className="btn-gold">Contact Us</Link>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Follow us</span>
              <SocialIconLinks base="bg-mist text-navy" />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

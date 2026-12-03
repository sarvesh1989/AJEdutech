import { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { BookOpen, ExternalLink, LayoutDashboard, Loader2, LogOut, Menu, ShieldAlert, Users, X } from 'lucide-react'
import Logo from '../../components/Logo'
import { getSession, isDemoMode, signIn, signOut } from '../../lib/store'
import { supabase } from '../../lib/supabase'

function Login({ onDone }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  async function submit(e) {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      await signIn(email, password)
      onDone()
    } catch (ex) {
      setErr(ex.message)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="bg-hero grid min-h-screen place-items-center px-5">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center"><Logo variant="full" dark className="h-32" /></div>
        <form onSubmit={submit} className="card space-y-4 p-8">
          <h1 className="font-display text-2xl font-bold text-navy">Admin sign in</h1>
          {isDemoMode ? (
            <div className="flex gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <p><b>Demo mode.</b> Supabase is not configured, so leads are saved only in this browser and no password is required. Configure Supabase (see README) before going live.</p>
            </div>
          ) : (
            <>
              <div><label className="label" htmlFor="a-email">Email</label><input id="a-email" type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></div>
              <div><label className="label" htmlFor="a-pass">Password</label><input id="a-pass" type="password" required className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></div>
            </>
          )}
          {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{err}</p>}
          <button className="btn-blue w-full !py-3.5" disabled={loading}>{loading && <Loader2 className="h-4 w-4 animate-spin" />}{isDemoMode ? 'Enter demo dashboard' : 'Sign in'}</button>
        </form>
      </div>
    </div>
  )
}

const LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/leads', label: 'Leads', icon: Users },
  { to: '/admin/courses', label: 'Courses', icon: BookOpen },
]

export default function AdminLayout() {
  const [session, setSession] = useState(undefined)
  const [open, setOpen] = useState(false)
  const nav = useNavigate()

  useEffect(() => {
    document.title = 'Admin | AJ Edutech'
    getSession().then(setSession)
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  if (session === undefined) return <div className="grid min-h-screen place-items-center"><Loader2 className="h-8 w-8 animate-spin text-royal" /></div>
  if (!session) return <Login onDone={() => getSession().then(setSession)} />

  const logout = async () => { await signOut(); setSession(null); nav('/admin') }

  return (
    <div className="min-h-screen bg-mist lg:pl-64">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-navy p-5 transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between"><Logo dark /><button className="text-white lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
        <p className="mt-8 px-3 text-[11px] font-semibold uppercase tracking-widest text-white/40">Admission Office</p>
        <nav className="mt-3 flex-1 space-y-1">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
              <l.icon className="h-4 w-4" /> {l.label}
            </NavLink>
          ))}
        </nav>
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:text-white"><ExternalLink className="h-4 w-4" /> View website</a>
        <button onClick={logout} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:text-white"><LogOut className="h-4 w-4" /> Sign out</button>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-navy/50 lg:hidden" onClick={() => setOpen(false)} />}
      <div>
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-5 backdrop-blur lg:px-8">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <p className="font-display font-bold text-navy">AJ Edutech Admin</p>
          {isDemoMode && <span className="ml-auto rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Demo mode · browser storage</span>}
        </header>
        <div className="p-5 lg:p-8"><Outlet /></div>
      </div>
    </div>
  )
}

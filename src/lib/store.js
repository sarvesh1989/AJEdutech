// Data layer. Uses Supabase when env vars are set, otherwise falls back to browser localStorage (demo mode).
import { supabase, isDemoMode } from './supabase'
import { normalizePhone } from './phone'

const LS = { leads: 'aj_enquiries', auth: 'aj_demo_admin' }
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || [] } catch { return [] } }
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()))

// ---------- Public ----------
export async function createEnquiry(input) {
  const row = {
    name: input.name.trim(),
    phone: normalizePhone(input.phone),
    email: input.email?.trim() || null,
    course: input.course || null,
    source: input.source || 'Website',
    message: input.message?.trim() || null,
    mode: input.mode || null,
    status: input.status || 'New',
  }
  if (supabase) {
    const { error } = await supabase.from('enquiries').insert(row)
    if (error) throw new Error('Could not submit enquiry. Please try WhatsApp instead.')
    return
  }
  const all = read(LS.leads)
  all.unshift({ ...row, id: uid(), created_at: new Date().toISOString(), notes: '', follow_up_date: null })
  write(LS.leads, all)
}

// ---------- Admin auth ----------
export async function getSession() {
  if (supabase) {
    const { data } = await supabase.auth.getSession()
    return data.session
  }
  return localStorage.getItem(LS.auth) ? { demo: true } : null
}

export async function signIn(email, password) {
  if (supabase) {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)
    return
  }
  localStorage.setItem(LS.auth, '1')
}

export async function signOut() {
  if (supabase) await supabase.auth.signOut()
  localStorage.removeItem(LS.auth)
}

// ---------- Admin data ----------
export async function listEnquiries() {
  if (supabase) {
    const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return data
  }
  return read(LS.leads)
}

export async function updateEnquiry(id, patch) {
  if (supabase) {
    const { error } = await supabase.from('enquiries').update(patch).eq('id', id)
    if (error) throw new Error(error.message)
    return
  }
  write(LS.leads, read(LS.leads).map((l) => (l.id === id ? { ...l, ...patch } : l)))
}

export { isDemoMode }

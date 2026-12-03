// Indian 10-digit mobile number starting 6–9.
export const PHONE_RE = /^[6-9]\d{9}$/

// Strip spaces, dashes and a +91 / 91 / 0 prefix, leaving the 10-digit mobile number.
export function normalizePhone(v) {
  const d = String(v || '').replace(/\D/g, '')
  if (d.length === 12 && d.startsWith('91')) return d.slice(2)
  if (d.length === 11 && d.startsWith('0')) return d.slice(1)
  return d
}

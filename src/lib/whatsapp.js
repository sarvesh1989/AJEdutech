import { SITE } from '../data/site'

export function waLink(message) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}

export function courseWaMessage(courseName) {
  return `Hello AJ Edutech, I am interested in the ${courseName}. Please share the syllabus, duration and upcoming batch details.`
}

export const GENERAL_WA = 'Hello AJ Edutech, I would like to know more about your courses and upcoming batches.'

// Admin → student
export function waToNumber(phone, message) {
  let digits = String(phone || '').replace(/\D/g, '')
  if (digits.length === 10) digits = '91' + digits
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

// Website form → institute's WhatsApp, with the visitor's details pre-filled.
export function enquiryWaMessage({ name, phone, email, courseName, mode, message, extra }) {
  const details = [
    `Name: ${name.trim()}`,
    `Mobile: ${phone.trim()}`,
    email?.trim() ? `Email: ${email.trim()}` : null,
    courseName ? `Course: ${courseName}` : null,
    mode ? `Preferred mode: ${mode}` : null,
    extra || null,
    message?.trim() ? `Message: ${message.trim()}` : null,
  ].filter(Boolean)
  return ['Hello AJ Edutech, I would like to enquire about a course.', '', ...details, '', 'Please share the next batch details.'].join('\n')
}

// Call directly inside the submit handler (before any await) so the browser doesn't block the new tab.
export function openWhatsApp(url) {
  const w = window.open(url, '_blank')
  if (w) w.opener = null
  else window.location.href = url
}

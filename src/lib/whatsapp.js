import { SITE } from '../data/site'

export function waLink(message) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}

export function courseWaMessage(courseName) {
  return `Hello AJ Edutech, I am interested in the ${courseName}. Please share the syllabus, duration, fees and upcoming batch details.`
}

export const GENERAL_WA = 'Hello AJ Edutech, I would like to know more about your courses, fees and upcoming batches.'

// Admin → student
export function waToNumber(phone, message) {
  let digits = String(phone || '').replace(/\D/g, '')
  if (digits.length === 10) digits = '91' + digits
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

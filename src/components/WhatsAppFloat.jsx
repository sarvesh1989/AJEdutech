import { useLocation } from 'react-router-dom'
import { WhatsAppIcon } from './Icon'
import { waLink, courseWaMessage, GENERAL_WA } from '../lib/whatsapp'
import { getCourse } from '../data/courses'

export default function WhatsAppFloat() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/admin')) return null
  const slug = pathname.match(/^\/courses\/([^/]+)/)?.[1]
  const course = slug && getCourse(slug)
  const msg = course ? courseWaMessage(course.name) : GENERAL_WA
  return (
    <a
      href={waLink(msg)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AJ Edutech on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-4 text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.7)] transition hover:scale-105"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden" />
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 sm:inline">Chat with us</span>
    </a>
  )
}

import { Sparkles } from 'lucide-react'
import { SITE } from '../data/site'

// Scrolling strip of taglines under the navbar. Edit this list to change what scrolls.
const ITEMS = [
  { text: 'कहाँ भटक रहे हो? AJ EDUTECH आओ!', lang: 'hi' },
  { text: 'Learn Skills. Build Careers. Create Your Future.', lang: 'en' },
  { text: 'ਸਹੀ ਹੁਨਰ, ਪੱਕਾ ਭਵਿੱਖ — AJ EDUTECH ਦੇ ਨਾਲ!', lang: 'pa' },
  { text: 'हुनर सीखो, भविष्य बनाओ!', lang: 'hi' },
  { text: 'NEW: Advanced Laptop & Chip-Level Repair Course', lang: 'en' },
  { text: 'Empowering Youth. Building Skills. Creating Futures.', lang: 'en' },
  { text: `Call ${SITE.phones.join(' / ')}`, lang: 'en' },
]

const FONT = { hi: 'font-hindi', pa: 'font-punjabi', en: 'font-display' }

function Row({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((it) => (
        <li key={it.text} lang={it.lang} className={`flex items-center whitespace-nowrap px-6 text-sm font-bold text-navy sm:text-base ${FONT[it.lang]}`}>
          <Sparkles className="mr-6 h-4 w-4 shrink-0 text-navy/60" aria-hidden="true" />
          {it.text}
        </li>
      ))}
    </ul>
  )
}

export default function TaglineTicker() {
  return (
    <div className="group relative z-10 overflow-hidden bg-gradient-to-r from-gold-2 via-gold to-gold-2 py-2.5 shadow-[0_6px_20px_-8px_rgba(255,210,31,0.6)]">
      {/* Two identical rows side by side; the track slides left by one row's width and loops. */}
      <div className="ticker-track flex w-max group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}

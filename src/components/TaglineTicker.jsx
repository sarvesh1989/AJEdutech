import { Sparkles } from 'lucide-react'
import { SITE } from '../data/site'

// Scrolling strip of taglines under the navbar. Edit this list to change what scrolls.
const ITEMS = [
  'Kahan Bhatak Rahe Ho? AJ EDUTECH Aao!',
  'Learn Today, Lead Tomorrow!',
  'Sahi Hunar, Pakka Bhavishya — AJ EDUTECH De Naal!',
  'Sirf Padhai Nahi, Industry-Ready Skills Ki Taiyari!',
  'Hunar Seekho, Bhavishya Banao!',
  'NEW: Advanced Laptop & Chip-Level Repair Course',
  'Sirf Certificate Nahi, Real-World Skills Ka Experience!',
  'Build Skills, Build Confidence, Build Your Future!',
  'Ab Sirf Job Ki Talaash Nahi, Job-Ready Banne Ki Taiyari!',
  'From Beginner to Professional, Your Journey Starts Here!',
  `Call ${SITE.phones.join(' / ')}`,
]

function Row({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((text) => (
        <li key={text} className="flex items-center whitespace-nowrap px-6 font-display text-sm font-bold text-navy sm:text-base">
          <Sparkles className="mr-6 h-4 w-4 shrink-0 text-navy/60" aria-hidden="true" />
          {text}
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

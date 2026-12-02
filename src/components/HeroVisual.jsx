import { motion, useReducedMotion } from 'framer-motion'
import { BrainCircuit, Code2, TrendingUp, Globe, Sparkles } from 'lucide-react'

// Abstract neural network: 4 layers of nodes with flowing edges.
const LAYERS = [
  [90, 170, 250, 330],
  [60, 140, 220, 300, 380],
  [60, 140, 220, 300, 380],
  [130, 210, 290],
]
const X = [60, 190, 320, 450]

export default function HeroVisual() {
  const reduce = useReducedMotion()
  const edges = []
  LAYERS.forEach((layer, li) => {
    if (li === LAYERS.length - 1) return
    layer.forEach((y1, a) => LAYERS[li + 1].forEach((y2, b) => edges.push({ k: `${li}-${a}-${b}`, x1: X[li], y1, x2: X[li + 1], y2, hot: (a + b + li) % 4 === 0 })))
  })

  const labels = [
    { t: 'AI', icon: BrainCircuit, cls: 'left-[2%] top-[8%]' },
    { t: 'Python', icon: Code2, cls: 'right-[0%] top-[18%]' },
    { t: 'Digital Marketing', icon: TrendingUp, cls: 'left-[-4%] bottom-[18%]' },
    { t: 'Web Development', icon: Globe, cls: 'right-[-2%] bottom-[6%]' },
    { t: 'Programming', icon: Sparkles, cls: 'left-[36%] top-[-4%]' },
  ]

  return (
    <div className="relative mx-auto aspect-[510/440] w-full max-w-[560px]">
      <div className="absolute inset-[12%] rounded-full bg-royal-2/30 blur-3xl" />
      <svg viewBox="0 0 510 440" className="relative h-full w-full" role="img" aria-label="Abstract neural network illustration">
        <defs>
          <linearGradient id="edge" x1="0" x2="1">
            <stop offset="0" stopColor="#4F8BFF" stopOpacity=".15" />
            <stop offset="1" stopColor="#4F8BFF" stopOpacity=".5" />
          </linearGradient>
          <radialGradient id="node">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".45" stopColor="#8DB4FF" />
            <stop offset="1" stopColor="#1A5CD6" />
          </radialGradient>
        </defs>
        {edges.map((e) => (
          <line key={e.k} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={e.hot ? '#FFD21F' : 'url(#edge)'} strokeOpacity={e.hot ? 0.55 : 1} strokeWidth={e.hot ? 1.3 : 1} className={e.hot ? 'edge-flow' : ''} />
        ))}
        {LAYERS.map((layer, li) =>
          layer.map((y, i) => (
            <g key={`${li}-${i}`}>
              <circle cx={X[li]} cy={y} r="16" fill="#1A5CD6" opacity=".18" className="node-pulse" style={{ animationDelay: `${(li + i) * 0.35}s` }} />
              <circle cx={X[li]} cy={y} r="7" fill="url(#node)" />
            </g>
          )),
        )}
      </svg>
      {labels.map((l, i) => (
        <motion.div
          key={l.t}
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
          className={`absolute ${l.cls}`}
        >
          <div className="glass floaty flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(26,92,214,0.6)]" style={{ animationDelay: `${i * 0.8}s` }}>
            <l.icon className="h-4 w-4 text-gold" />
            {l.t}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

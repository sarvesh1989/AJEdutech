import Icon from './Icon'

// Illustrated header for a course — gradient, grid and glowing icon (no stock photos needed).
export default function CourseArt({ course, className = 'h-44' }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${course.accent} ${className}`}>
      <div className="grid-lines absolute inset-0 opacity-70" />
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-12 -left-6 h-36 w-36 rounded-full bg-navy/30 blur-2xl" />
      <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
        <circle cx="78%" cy="50%" r="60" fill="none" stroke="white" strokeOpacity=".5" />
        <circle cx="78%" cy="50%" r="95" fill="none" stroke="white" strokeOpacity=".25" strokeDasharray="3 6" />
      </svg>
      <div className="absolute right-[14%] top-1/2 grid h-20 w-20 -translate-y-1/2 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur-md">
        <Icon name={course.icon} className="h-10 w-10 text-white" strokeWidth={1.6} />
      </div>
      <div className="absolute bottom-4 left-5 flex flex-wrap gap-1.5">
        {course.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{t}</span>
        ))}
      </div>
    </div>
  )
}

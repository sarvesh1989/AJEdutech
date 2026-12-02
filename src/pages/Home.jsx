import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, Award, BookOpenCheck, Briefcase, Check, ChevronLeft, ChevronRight,
  Compass, Hammer, MousePointerClick, PhoneCall, Quote, Rocket, Sparkles, Users, Wrench, GraduationCap,
} from 'lucide-react'
import HeroVisual from '../components/HeroVisual'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CourseCard from '../components/CourseCard'
import ProjectGallery from '../components/ProjectGallery'
import CourseFinder from '../components/CourseFinder'
import ContactBlock from '../components/ContactBlock'
import { WhatsAppIcon } from '../components/Icon'
import { COURSES, getCourse } from '../data/courses'
import { TESTIMONIALS } from '../data/testimonials'
import { waLink, GENERAL_WA } from '../lib/whatsapp'
import { useSeo } from '../lib/seo'

function Hero() {
  const reduce = useReducedMotion()
  const fade = (d) => ({ initial: reduce ? false : { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] } })
  return (
    <section className="bg-hero relative overflow-hidden pt-[72px]">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <motion.span {...fade(0)} className="eyebrow-dark font-hindi !text-sm !normal-case !tracking-normal"><Sparkles className="h-3.5 w-3.5" /> सीखो आज • आगे बढ़ो कल</motion.span>
          <motion.h1 {...fade(0.08)} style={{ letterSpacing: '0.005em', wordSpacing: '0.08em' }} className="font-hindi mt-6 text-[40px] font-extrabold leading-[1.2] text-white sm:text-6xl xl:text-[64px]">
            कहाँ भटक रहे हो?
            <span className="relative mt-2 block w-fit sm:whitespace-nowrap">
              <span className="relative z-10 bg-gradient-to-r from-gold via-[#FFE680] to-gold bg-clip-text text-transparent">AJ EDUTECH आओ!</span>
              <span className="absolute -inset-x-3 bottom-1 -z-0 h-4 rounded-full bg-gold/25 blur-[2px] sm:h-5" aria-hidden="true" />
            </span>
          </motion.h1>
          <motion.p {...fade(0.14)} className="font-hindi mt-5 max-w-xl text-xl font-semibold text-white sm:text-2xl">
            अपने भविष्य का सही रास्ता अपनाओ!
          </motion.p>
          <motion.p {...fade(0.18)} className="font-hindi mt-3 max-w-xl text-lg leading-relaxed text-white/75">
            कौशल विकास सीखो, अपने करियर को दिशा दो और रोजगार के अवसरों की ओर बढ़ो।
          </motion.p>
          <motion.div {...fade(0.22)} className="mt-6 max-w-xl border-l-2 border-gold/60 pl-4">
            <p className="font-display text-lg font-bold text-white">Build In-Demand Tech Skills. <span className="text-gold">Create Your Future.</span></p>
            <p className="mt-1 text-sm leading-relaxed text-white/60">Learn Artificial Intelligence, Programming, Digital Marketing and practical technology skills with hands-on training.</p>
          </motion.div>
          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap gap-3">
            <Link to="/courses" className="btn-gold !px-6 !py-3.5 text-base">Explore Courses <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
          <motion.ul {...fade(0.32)} className="mt-10 grid max-w-lg grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/70">
            {['Hands-on, project-based learning', 'Classroom, online & weekend batches', 'Mentor guidance throughout', 'Course completion certificate'].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-gold" /> {t}</li>
            ))}
          </motion.ul>
        </div>
        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          <HeroVisual />
        </motion.div>
      </div>
      <div className="relative border-t border-white/10 bg-white/[0.03]">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 text-sm font-medium text-white/55">
          {COURSES.map((c) => <Link key={c.slug} to={`/courses/${c.slug}`} className="transition hover:text-gold">{c.short}</Link>)}
        </div>
      </div>
    </section>
  )
}

function Courses() {
  return (
    <section className="bg-mist py-24" id="courses">
      <div className="container-x">
        <SectionHeading eyebrow="Our Professional Courses" title="Career-focused courses, built around practice" text="Choose from six programs — each with a structured curriculum, real projects and mentor support." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c, i) => <Reveal key={c.slug} delay={i * 0.06}><CourseCard course={c} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}

function FeaturedAI() {
  const ai = getCourse('artificial-intelligence')
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-royal/5 blur-3xl" />
      <div className="container-x relative grid gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow"><Rocket className="h-3.5 w-3.5" /> Featured Program</span>
          <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-5xl">Artificial Intelligence <span className="text-royal">Professional Program</span></h2>
          <p className="mt-5 text-lg text-slate-soft">{ai.description}</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[['6', 'Months'], ['7', 'Modules'], ['8', 'Projects']].map(([n, l]) => (
              <div key={l} className="rounded-2xl border border-royal/10 bg-mist p-4 text-center">
                <p className="font-display text-3xl font-extrabold text-royal">{n}</p>
                <p className="text-sm text-slate-soft">{l}</p>
              </div>
            ))}
          </div>
          <p className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wider text-navy">Projects you'll build</p>
          <div className="flex flex-wrap gap-2">
            {ai.projects.map((p) => <span key={p} className="chip !bg-navy/5 !py-1.5 !text-navy"><Hammer className="mr-1.5 h-3 w-3 text-royal" />{p}</span>)}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/courses/artificial-intelligence" className="btn-blue">View AI Curriculum <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl bg-navy p-6 shadow-[0_40px_80px_-30px_rgba(7,26,61,0.6)] sm:p-8">
            <div className="grid-lines absolute inset-0 rounded-3xl opacity-60" />
            <p className="relative mb-6 flex items-center justify-between text-sm font-semibold text-white/70">
              <span>Curriculum roadmap</span><span className="rounded-full bg-gold px-3 py-1 text-xs text-navy">6 Months</span>
            </p>
            <ol className="relative space-y-3">
              {ai.modules.map((m, i) => (
                <li key={m.title} className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-gold/40 hover:bg-white/10">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg font-display text-sm font-bold ${i === ai.modules.length - 1 ? 'bg-gold text-navy' : 'bg-royal-2/30 text-white'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-semibold text-white">{m.title}</p>
                    <p className="mt-0.5 text-xs text-white/55">Project: {m.project}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const WHY = [
  { icon: Wrench, t: 'Hands-on Training', d: 'Learn by doing — every concept is practised on real tools and exercises.' },
  { icon: Users, t: 'Expert Mentorship', d: 'Guidance from trainers who help you through doubts, projects and next steps.' },
  { icon: Hammer, t: 'Practical Projects', d: 'Build projects in every course that you can show in your portfolio.' },
  { icon: Award, t: 'Course Certification', d: 'Receive an AJ Edutech certificate on completing your course and projects.' },
  { icon: Briefcase, t: 'Career Support', d: 'Guidance on resumes, portfolios and interview preparation.' },
  { icon: GraduationCap, t: 'Skill Development', d: 'Structured learning paths from beginner to advanced level.' },
]

function Why() {
  return (
    <section className="bg-mist py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Why AJ Edutech" title="Training that turns learning into real skill" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.05}>
              <div className="card group h-full p-7 transition hover:-translate-y-1">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-royal to-royal-2 text-white shadow-[0_10px_24px_-8px_rgba(11,69,168,0.7)] transition group-hover:scale-110">
                  <w.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{w.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-soft">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  const steps = [
    { icon: MousePointerClick, t: 'Explore Courses', d: 'Browse programs and curricula' },
    { icon: Compass, t: 'Find Your Course', d: 'Take the 1-minute Course Finder' },
    { icon: PhoneCall, t: 'Talk to Counsellor', d: 'Get fees, batches and guidance' },
    { icon: BookOpenCheck, t: 'Start Learning', d: 'Join your batch and start building' },
  ]
  return (
    <section className="bg-white py-24">
      <div className="container-x">
        <SectionHeading eyebrow="How to Join" title="Your path to admission — simple and clear" />
        <div className="relative grid gap-6 md:grid-cols-4">
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-gradient-to-r from-royal/0 via-royal/40 to-royal/0 md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08} className="relative text-center">
              <span className={`relative mx-auto grid h-16 w-16 place-items-center rounded-2xl ${i === 1 ? 'bg-gold text-navy' : 'bg-navy text-white'} shadow-lg`}>
                <s.icon className="h-7 w-7" />
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-bold text-royal ring-2 ring-royal/20">{i + 1}</span>
              </span>
              <h3 className="mt-4 font-display font-bold text-navy">{s.t}</h3>
              <p className="mt-1 text-sm text-slate-soft">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="bg-mist py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Live Projects" title="Learn by building real projects" text="A look at the kind of projects students build during our courses." />
        <ProjectGallery limit={6} />
        <div className="mt-10 text-center"><Link to="/projects" className="btn-outline">View all projects <ArrowRight className="h-4 w-4" /></Link></div>
      </div>
    </section>
  )
}

function Finder() {
  return (
    <section className="bg-hero relative overflow-hidden py-24" id="course-finder">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="eyebrow-dark">🤖 AI Course Finder</span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">Find the right course for <span className="text-gold">your future</span></h2>
          <p className="mt-5 text-lg text-white/65">Answer 5 quick questions about who you are, what interests you and your goals. We'll match you with the program that fits best.</p>
          <ul className="mt-8 space-y-3 text-white/75">
            {['Takes less than a minute', 'Personalised recommendation with reasons', 'Request a callback or WhatsApp straight from your result'].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-gold/15"><Check className="h-3.5 w-3.5 text-gold" /></span>{t}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}><CourseFinder /></Reveal>
      </div>
    </section>
  )
}

function Testimonials() {
  const items = TESTIMONIALS.length
    ? TESTIMONIALS
    : [1, 2, 3].map((n) => ({ placeholder: true, name: `Student name ${n}`, course: COURSES[n - 1].slug, quote: 'Genuine student feedback will appear here once shared by our students. This is a placeholder.' }))
  const [i, setI] = useState(0)
  const go = (d) => setI((i + d + items.length) % items.length)
  return (
    <section className="bg-white py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Student Stories" title="What our students say" />
        <div className="mx-auto max-w-3xl">
          <div className="card relative overflow-hidden p-8 sm:p-12">
            {items[i].placeholder && <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Placeholder</span>}
            <Quote className="h-10 w-10 text-gold" />
            <p className="mt-4 font-display text-xl leading-relaxed text-navy sm:text-2xl">“{items[i].quote}”</p>
            <div className="mt-8 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-royal to-navy font-bold text-white">{items[i].name[0]}</span>
              <div>
                <p className="font-semibold text-navy">{items[i].name}</p>
                <p className="text-sm text-slate-soft">{getCourse(items[i].course)?.short}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4">
            <button onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 hover:border-royal hover:text-royal" aria-label="Previous testimonial"><ChevronLeft className="h-5 w-5" /></button>
            <div className="flex gap-2">{items.map((_, k) => <span key={k} className={`h-2 rounded-full transition-all ${k === i ? 'w-6 bg-royal' : 'w-2 bg-slate-300'}`} />)}</div>
            <button onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 hover:border-royal hover:text-royal" aria-label="Next testimonial"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AdmissionCTA() {
  return (
    <section className="bg-white pb-24">
      <div className="container-x">
        <Reveal>
          <div className="bg-hero relative overflow-hidden rounded-[32px] px-6 py-16 text-center sm:px-16">
            <div className="grid-lines absolute inset-0" />
            <div className="absolute -bottom-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />
            <div className="relative">
              <span className="eyebrow-dark">Admissions Open</span>
              <p className="font-hindi mx-auto mt-5 max-w-2xl text-2xl font-bold text-gold sm:text-3xl">भटकना छोड़ो, हुनर से जुड़ो!</p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold text-white sm:text-5xl">Your Future Starts with the <span className="text-gold">Right Skills.</span></h2>
              <p className="font-hindi mx-auto mt-4 max-w-xl text-lg text-white/75">आज कौशल सीखने का समय है, कल नौकरी पाने का अवसर! AJ Edutech से जुड़िए और अपने भविष्य को नई दिशा दीजिए।</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link to="/contact" className="btn-ghost !px-6 !py-3.5"><PhoneCall className="h-4 w-4" /> Talk to Counsellor</Link>
                <a href={waLink(GENERAL_WA)} target="_blank" rel="noopener noreferrer" className="btn-wa !px-6 !py-3.5"><WhatsAppIcon /> WhatsApp Enquiry</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="bg-mist py-24" id="contact">
      <div className="container-x">
        <SectionHeading eyebrow="Student Enquiry" title="Get in touch with us" text="Have a question about a course, fees or batches? We're happy to help." />
        <ContactBlock source="Website" />
      </div>
    </section>
  )
}

export default function Home() {
  useSeo({ description: 'AJ Edutech — practical training in Artificial Intelligence, Programming, Web Designing, Digital Marketing, Social Media Marketing and Laptop Repair.' })
  return (
    <>
      <Hero />
      <Courses />
      <FeaturedAI />
      <Why />
      <Projects />
      <Finder />
      <Journey />
      <Testimonials />
      <AdmissionCTA />
      <Contact />
    </>
  )
}

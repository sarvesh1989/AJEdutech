import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Briefcase, Check, Clock, Gauge, Hammer, MonitorPlay, Users, Wrench } from 'lucide-react'
import { COURSES, LENGTH_LABEL, courseDuration, getCourse } from '../data/courses'
import { SITE } from '../data/site'
import Reveal from '../components/Reveal'
import FAQ from '../components/FAQ'
import EnquiryForm from '../components/EnquiryForm'
import CourseCard from '../components/CourseCard'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { waLink, courseWaMessage } from '../lib/whatsapp'
import { useSeo } from '../lib/seo'

function Block({ title, icon: I, children }) {
  return (
    <Reveal className="card p-7">
      <h2 className="mb-5 flex items-center gap-3 font-display text-xl font-bold text-navy">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal/10 text-royal"><I className="h-5 w-5" /></span>
        {title}
      </h2>
      {children}
    </Reveal>
  )
}

export default function CourseDetail() {
  const { slug } = useParams()
  const c = getCourse(slug)
  const schema = useMemo(
    () =>
      c && [
        {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: c.name,
          description: c.description,
          provider: { '@type': 'Organization', name: SITE.name, sameAs: SITE.url },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
      ],
    [c],
  )
  useSeo({ title: c?.name, description: c ? `${c.name} at AJ Edutech — ${c.tagline}` : undefined, schema })
  if (!c) return <Navigate to="/courses" replace />

  const wa = waLink(courseWaMessage(c.name))
  const facts = [
    { icon: Clock, l: 'Duration', v: courseDuration(c) },
    { icon: Gauge, l: 'Level', v: c.level },
    { icon: MonitorPlay, l: 'Training mode', v: c.modes.join(' · ') },
    ...(c.eligibility ? [{ icon: Users, l: 'Eligibility', v: c.eligibility }] : []),
    ...(c.assessment ? [{ icon: BadgeCheck, l: 'Assessment', v: c.assessment }] : []),
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-hero relative overflow-hidden pt-[72px]">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-x relative grid items-center gap-10 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-20">
          <Reveal>
            <nav className="mb-6 text-sm text-white/50" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-white">Home</Link> / <Link to="/courses" className="hover:text-white">Courses</Link> / <span className="text-white/80">{c.short}</span>
            </nav>
            <div className="flex items-center gap-3">
              <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${c.accent} shadow-lg`}><Icon name={c.icon} className="h-7 w-7 text-white" /></span>
              <div className="flex flex-wrap gap-2">{c.tags.map((t) => <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">{t}</span>)}</div>
            </div>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl">{c.name}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/70">{c.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-wa !px-6 !py-3.5"><WhatsAppIcon /> WhatsApp Enquiry</a>
              <a href="#curriculum" className="btn-ghost !px-6 !py-3.5">View Curriculum</a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass grid grid-cols-2 gap-px overflow-hidden !bg-white/10">
              {facts.map((f) => (
                <div key={f.l} className="bg-navy/60 p-5">
                  <f.icon className="h-5 w-5 text-gold" />
                  <p className="mt-3 text-xs uppercase tracking-wider text-white/50">{f.l}</p>
                  <p className="mt-1 font-semibold text-white">{f.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            <Block title="Course overview" icon={BadgeCheck}>
              <p className="leading-relaxed text-slate-soft">{c.description}</p>
            </Block>

            {c.whyThis && (
              <Block title="Why this course" icon={Check}>
                <ul className="space-y-2 text-sm text-slate-soft">{c.whyThis.map((s) => <li key={s} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" />{s}</li>)}</ul>
              </Block>
            )}

            <Block title="Course length" icon={Clock}>
              <div className={`grid gap-4 ${Object.keys(c.coverage).length > 1 ? 'sm:grid-cols-3' : ''}`}>
                {Object.keys(c.coverage).map((m) => (
                  <div key={m} className={`relative rounded-2xl border p-5 text-center ${m === '6' && Object.keys(c.coverage).length > 1 ? 'border-royal bg-royal/[0.04] ring-1 ring-royal/20' : 'border-slate-200'}`}>
                    {m === '6' && Object.keys(c.coverage).length > 1 && <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-royal px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Best value</span>}
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-soft">{LENGTH_LABEL[m]}</p>
                    <p className="mt-3 border-t border-slate-200 pt-3 text-xs leading-snug text-slate-soft">{c.coverage[m]}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-soft">Available online and offline. Certificate on completion. Ask our counsellor about batch timings.</p>
            </Block>

            <div id="curriculum" className="scroll-mt-24">
              <Reveal>
                <h2 className="mb-5 font-display text-2xl font-extrabold text-navy">Full curriculum <span className="text-base font-medium text-slate-soft">· {c.modules.length} modules</span></h2>
              </Reveal>
              <ol className="space-y-4">
                {c.modules.map((m, i) => (
                  <Reveal as="li" key={m.title} delay={i * 0.03} className="card overflow-hidden">
                    <div className="flex flex-col gap-4 p-6 sm:flex-row">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy font-display font-bold text-gold">{String(i + 1).padStart(2, '0')}</span>
                      <div className="flex-1">
                        <h3 className="font-display text-lg font-bold text-navy">{m.title}</h3>
                        <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-slate-soft sm:grid-cols-2">
                          {m.topics.map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" />{t}</li>)}
                        </ul>
                        <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gold/15 px-3 py-1.5 text-sm font-medium text-navy"><Hammer className="h-4 w-4" /> Project: {m.project}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <Block title="Skills you'll gain" icon={Gauge}>
                <ul className="space-y-2 text-sm text-slate-soft">{c.skills.map((s) => <li key={s} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" />{s}</li>)}</ul>
              </Block>
              <Block title="Tools you'll use" icon={Wrench}>
                <div className="flex flex-wrap gap-2">{c.tools.map((t) => <span key={t} className="chip !py-1.5">{t}</span>)}</div>
              </Block>
              <Block title="Who can join" icon={Users}>
                <ul className="space-y-2 text-sm text-slate-soft">{c.whoCanJoin.map((s) => <li key={s} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" />{s}</li>)}</ul>
              </Block>
              <Block title="Career opportunities" icon={Briefcase}>
                <ul className="space-y-2 text-sm text-slate-soft">{c.careers.map((s) => <li key={s} className="flex gap-2"><ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-gold-2" />{s}</li>)}</ul>
              </Block>
            </div>

            <Block title="Projects in this course" icon={Hammer}>
              <div className="grid gap-3 sm:grid-cols-2">
                {c.projects.map((p, i) => (
                  <div key={p} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-royal/10 text-sm font-bold text-royal">{i + 1}</span>
                    <span className="font-medium text-navy">{p}</span>
                  </div>
                ))}
              </div>
            </Block>

            <div>
              <Reveal><h2 className="mb-5 font-display text-2xl font-extrabold text-navy">Frequently asked questions</h2></Reveal>
              <FAQ key={c.slug} items={c.faqs} />
            </div>
          </div>

          {/* Sticky enquiry */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card overflow-hidden">
              <div className="bg-navy p-6">
                <p className="text-sm text-white/60">Enquire about</p>
                <p className="font-display text-lg font-bold text-white">{c.short}</p>
              </div>
              <div className="p-6">
                <EnquiryForm key={c.slug} defaultCourse={c.slug} source="Course Page" compact />
                <div className="my-4 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" /> or <span className="h-px flex-1 bg-slate-200" /></div>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-wa w-full"><WhatsAppIcon /> Ask on WhatsApp</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <h2 className="mb-8 font-display text-2xl font-extrabold text-navy">Explore other courses</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {COURSES.filter((x) => x.slug !== c.slug).slice(0, 3).map((x) => <CourseCard key={x.slug} course={x} />)}
          </div>
        </div>
      </section>
    </>
  )
}

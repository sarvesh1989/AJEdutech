import { Eye, Target, HeartHandshake, Lightbulb, Hammer, Users } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ChairmanMessage from '../components/ChairmanMessage'
import { AdmissionCTA } from './Home'
import SocialConnect from '../components/SocialConnect'
import { SITE } from '../data/site'
import { useSeo } from '../lib/seo'

export default function About() {
  useSeo({ title: 'About Us', description: `About ${SITE.name} — a technology training institute focused on practical, project-based learning.` })
  const values = [
    { icon: Hammer, t: 'Practice over theory', d: 'Every course is built around doing — exercises, labs and projects.' },
    { icon: Lightbulb, t: 'Future-ready skills', d: 'We teach the tools and technologies the industry uses today, including AI.' },
    { icon: Users, t: 'Personal attention', d: 'Mentors who know students by name and track their progress.' },
    { icon: HeartHandshake, t: 'Honest guidance', d: 'We help students choose the course that genuinely fits their goals.' },
  ]
  return (
    <>
      <PageHero eyebrow="About AJ Edutech" title="Learn Today • Build Skills • Create Tomorrow" text={`${SITE.name} is a technology training institute helping students and professionals build practical skills in AI, programming, web, digital marketing and chip-level laptop repair.`} />
      <section className="bg-white py-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="card p-8">
            <Target className="h-9 w-9 text-royal" />
            <h2 className="mt-4 font-display text-2xl font-bold text-navy">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-slate-soft">To make quality technology education practical and accessible — so every learner leaves with skills they can use, projects they can show, and the confidence to grow their career or business.</p>
          </Reveal>
          <Reveal delay={0.1} className="card p-8">
            <Eye className="h-9 w-9 text-royal" />
            <h2 className="mt-4 font-display text-2xl font-bold text-navy">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-slate-soft">To be a trusted name in skill-based technology education, known for hands-on training, honest guidance and learners who create real value with what they learn.</p>
          </Reveal>
        </div>
      </section>
      <ChairmanMessage className="bg-mist py-24" />
      <section className="bg-white py-24">
        <div className="container-x">
          <SectionHeading eyebrow="What we believe" title="How we teach" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.05} className="card p-7">
                <v.icon className="h-8 w-8 text-gold-2" />
                <h3 className="mt-4 font-display font-bold text-navy">{v.t}</h3>
                <p className="mt-2 text-sm text-slate-soft">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <div className="pt-24"><AdmissionCTA /></div>
      <SocialConnect />
    </>
  )
}

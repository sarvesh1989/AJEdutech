import PageHero from '../components/PageHero'
import ContactBlock from '../components/ContactBlock'
import { useSeo } from '../lib/seo'
import { Phone } from 'lucide-react'
import { SITE } from '../data/site'

export default function Contact() {
  useSeo({ title: 'Contact', description: 'Contact AJ Edutech for course details and batch timings. Call, email or WhatsApp us.' })
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in touch with AJ Edutech" text="Let's build your future with Artificial Intelligence! Have questions about our AI courses, admission process or training programs? We are here to help you." />
      <section className="bg-mist pb-24"><div className="container-x"><ContactBlock source="Contact" /></div></section>
      <section className="bg-white py-16">
        <div className="container-x text-center">
          <span className="eyebrow">Visit Our Institute</span>
          <h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">{SITE.name === 'AJ EDUTECH PRIVATE LIMITED' ? 'AJ Edutech Pvt Ltd' : SITE.name}</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-soft">We welcome students and parents to visit our institute and learn more about our courses and training programs.</p>
          <p className="mt-4 font-semibold text-navy">{SITE.address}</p>
          <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="btn-blue mt-6"><Phone className="h-4 w-4" /> Call Now</a>
          <p className="mt-8 text-sm font-semibold text-royal">{SITE.tagline}</p>
        </div>
      </section>
    </>
  )
}

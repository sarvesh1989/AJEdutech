import PageHero from '../components/PageHero'
import ContactBlock from '../components/ContactBlock'
import { useSeo } from '../lib/seo'

export default function Contact() {
  useSeo({ title: 'Contact', description: 'Contact AJ Edutech for course details, fees and batch timings. Call, email or WhatsApp us.' })
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Talk to a counsellor" text="Questions about courses, fees or batches? Reach out — we usually respond within a working day." />
      <section className="bg-mist pb-24"><div className="container-x"><ContactBlock source="Contact" /></div></section>
    </>
  )
}

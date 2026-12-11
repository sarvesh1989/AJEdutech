import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import FAQ from '../components/FAQ'
import { useSeo } from '../lib/seo'
import { SITE } from '../data/site'
import { COURSES } from '../data/courses'

const ITEMS = [
  { q: 'What is AJ Edutech Pvt Ltd?', a: 'AJ Edutech Pvt Ltd is an educational institute focused on providing technology-oriented education, practical learning and future-ready skills, including Artificial Intelligence.' },
  { q: 'Where is AJ Edutech Pvt Ltd located?', a: 'Our institute is located at SCO 90, Sector 40-C, Chandigarh – 160036.' },
  { q: 'Which courses are offered at AJ Edutech?', a: `We offer AI and technology-related learning programs, including: ${COURSES.map((c) => c.short).join(', ')}.` },
  { q: 'Is Artificial Intelligence suitable for beginners?', a: 'Yes! Beginners can start learning AI from the fundamentals and gradually progress to advanced concepts and practical projects.' },
  { q: 'Do I need coding knowledge to learn AI?', a: 'No. You can start with AI fundamentals and generative AI tools without prior coding knowledge. Python programming is introduced as part of technical learning.' },
  { q: 'Will I learn ChatGPT and other AI tools?', a: 'Yes. Students learn how to use ChatGPT, generative AI and other AI tools for productivity, content creation and practical applications.' },
  { q: 'Is practical training included?', a: 'Our AI curriculum includes practical AI projects to help students apply their knowledge and develop hands-on skills.' },
  { q: 'Who can join the AI course?', a: 'Students, college learners, working professionals, entrepreneurs and beginners interested in Artificial Intelligence can enquire about admission.' },
  { q: 'Do I need a science or computer background?', a: 'Not necessarily. Beginners from different educational backgrounds can start with AI fundamentals.' },
  { q: 'Is AJ Edutech registered with the Ministry of Corporate Affairs?', a: 'AJ Edutech Pvt Ltd is a registered company under the Ministry of Corporate Affairs, Government of India. Company registration should not be confused with government accreditation of individual courses.' },
  { q: 'How can I enquire about admission?', a: `You can visit our institute at SCO 90, Sector 40-C, Chandigarh, to enquire about courses and admission. You can also call or WhatsApp us on ${SITE.phones.join(' / ')}, or send an enquiry from the Contact page.` },
  { q: 'Why choose AJ Edutech Pvt Ltd?', a: 'We focus on practical learning, modern AI tools, programming skills and project-based education to help students prepare for technology-driven opportunities.' },
  { q: 'Do you provide demo classes?', a: 'Yes, the demo class is free, so you can try us at no cost before you enrol.' },
  { q: 'Are online classes available?', a: 'Yes. Courses are available online as well as at our Chandigarh campus.' },
  { q: 'Is placement assistance available?', a: 'We help with portfolio, resume and interview preparation. No placement guarantee is implied.' },
]

export default function FaqPage() {
  useSeo({
    title: 'FAQ',
    description: 'Frequently asked questions about AJ Edutech Pvt Ltd, our AI courses, admission and training.',
    schema: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: ITEMS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  })
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently Asked Questions" text="Answers to common questions about AJ Edutech Pvt Ltd, our courses and admissions." />
      <section className="bg-mist pb-24">
        <div className="container-x mx-auto max-w-3xl">
          <FAQ items={ITEMS} />
          <div className="mt-10 text-center">
            <p className="font-display text-lg font-bold text-navy">Admissions Open – Start Your AI Learning Journey Today</p>
            <p className="mt-1 text-sm text-slate-soft">{SITE.address}</p>
            <Link to="/contact" className="btn-blue mt-5">Enquire now</Link>
          </div>
        </div>
      </section>
    </>
  )
}

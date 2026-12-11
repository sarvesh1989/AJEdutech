import PageHero from '../components/PageHero'
import { useSeo } from '../lib/seo'

const SUMMARY = [
  'You get a full refund if you ask within 7 days of enrolment and before you attend your 3rd class.',
  'After your 3rd class, or after 7 days, we do not give refunds.',
  'We do not give refunds if you switch to a different course or if your trainer changes.',
  'The demo class is free, so you can try us at no cost before you enrol.',
]

const NO_REFUND = [
  'After you have attended your 3rd class.',
  'More than 7 days after you enrol.',
  'If you move to a different course.',
  'If the trainer for your batch changes.',
]

const INCLUDE = [
  'your name and phone number',
  'your course and batch',
  'your enrolment date',
  'your payment receipt or transaction ID',
]

function List({ items }) {
  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-6">
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  )
}

function Section({ n, title, children }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-bold text-navy">{n}. {title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  )
}

export default function RefundPolicy() {
  useSeo({ title: 'Refund & Cancellation Policy', description: 'Refund and cancellation policy for courses at AJ Edutech Pvt. Ltd.' })
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Refund & Cancellation Policy"
        text="What happens to your course fee if you leave a course at AJ Edutech Pvt. Ltd., and how to ask for a refund."
      />
      <section className="bg-mist pb-24">
        <div className="container-x">
          <article className="card mx-auto max-w-3xl p-8 text-base leading-relaxed text-slate-soft sm:p-10">
            <div className="rounded-2xl border-l-4 border-gold bg-mist px-5 py-4">
              <h2 className="font-display text-xl font-bold text-navy">Summary</h2>
              <List items={SUMMARY} />
            </div>

            <Section n={1} title="Full refund">
              <p>Ask within 7 days of enrolment and before you attend your 3rd class. We will refund everything you have paid, with no deductions.</p>
            </Section>
            <Section n={2} title="When we do not give a refund">
              <List items={NO_REFUND} />
            </Section>
            <Section n={3} title="If we cancel or reschedule your batch">
              <p>We will offer you a place in another batch or a full refund.</p>
            </Section>
            <Section n={4} title="How to ask for a refund">
              <p>
                Email <a className="font-semibold text-royal underline" href="mailto:info@ajedutech.org">info@ajedutech.org</a>, or hand in a written request at our campus (Mon–Fri 9:30 AM–6:30 PM). Please include:
              </p>
              <List items={INCLUDE} />
              <p className="mt-3">We use the date your request reaches us to check the 7-day window.</p>
            </Section>
            <Section n={5} title="How we pay refunds">
              <p>We pay refunds to your original payment method within 10 days of your request. If you pay in instalments, we refund the amount you have paid so far.</p>
            </Section>
            <Section n={6} title="Courses with a fee on request">
              <p>For Generative AI &amp; AI Agents and Industrial Training, the same rules apply to the fee agreed when you enrol.</p>
            </Section>
          </article>
        </div>
      </section>
    </>
  )
}

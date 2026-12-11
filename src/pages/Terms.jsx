import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useSeo } from '../lib/seo'
import { SITE } from '../data/site'
import { COURSES } from '../data/courses'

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
      <div className="mt-2 space-y-3">{children}</div>
    </section>
  )
}

export default function Terms() {
  useSeo({ title: 'Terms & Conditions', description: 'Terms and Conditions for using the AJ Edutech Pvt Ltd website and enrolling in our courses.' })
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" text="AJ Edutech Pvt Ltd · Last updated: December 2026" />
      <section className="bg-mist pb-24">
        <div className="container-x">
          <article className="card mx-auto max-w-3xl p-8 text-base leading-relaxed text-slate-soft sm:p-10">
            <Section n={1} title="Introduction">
              <p>Welcome to AJ Edutech Pvt Ltd. By accessing our website, submitting an enquiry or enrolling in any course offered by our institute, you agree to comply with these Terms and Conditions.</p>
              <p>These terms are intended to establish a clear understanding between AJ Edutech Pvt Ltd and its students, visitors and prospective learners.</p>
            </Section>
            <Section n={2} title="About Our Institute">
              <p>AJ Edutech Pvt Ltd provides educational and skill-development programs focused on modern technology and Artificial Intelligence.</p>
              <p>Our courses may include:</p>
              <List items={COURSES.map((c) => c.short)} />
              <p>Institute Address: {SITE.address}.</p>
            </Section>
            <Section n={3} title="Course Enrolment and Admission">
              <List items={['Students must provide accurate and complete information during registration.', 'Admission is subject to the institute’s eligibility requirements and seat availability.', 'Students are responsible for providing correct contact details.', 'AJ Edutech Pvt Ltd reserves the right to accept or reject an admission application in accordance with its admission policies and applicable law.', 'Course enrolment will be confirmed after completion of the required admission formalities.']} />
            </Section>
            <Section n={4} title="Course Fees and Payments">
              <List items={['Course fees will be communicated to students before admission.', 'Students must pay the applicable fees according to the agreed payment schedule.', 'Any applicable discounts or promotional offers will be subject to their stated terms and validity.', 'Students should obtain payment receipts for all transactions.', 'Any additional charges, if applicable, will be communicated before they are incurred.']} />
            </Section>
            <Section n={5} title="Course Duration and Class Schedule">
              <List items={['Course duration and class schedules will be communicated at the time of admission.', 'The institute may make reasonable changes to class timings, batches, trainers or schedules when necessary.', 'Students will be informed of significant schedule changes.']} />
            </Section>
            <Section n={6} title="Attendance and Student Responsibilities">
              <p>Students are expected to:</p>
              <List items={['Attend classes regularly and punctually.', 'Participate in practical sessions and assignments.', 'Maintain discipline and respectful behaviour.', 'Follow institute rules and instructions.', 'Use computers, software and learning resources responsibly.', 'Avoid activities that disturb other students or institute operations.']} />
            </Section>
            <Section n={7} title="Learning Materials and Intellectual Property">
              <p>All course materials, notes, presentations, videos, assignments and other educational resources provided by AJ Edutech Pvt Ltd are intended for personal educational use.</p>
              <p>Students must not reproduce, distribute, sell or commercially use institute materials without prior written permission from the rightful owner.</p>
            </Section>
            <Section n={8} title="Certificates and Course Completion">
              <List items={['Certificates, where offered, will be subject to the applicable course completion requirements.', 'Students may be required to complete assignments, practical projects or assessments.', 'Certificate eligibility and issuance conditions will be communicated by the institute.', 'Enrolment in a course does not automatically guarantee a certificate or external accreditation.']} />
            </Section>
            <Section n={9} title="Placement and Career Opportunities">
              <p>AJ Edutech Pvt Ltd aims to help students develop practical and career-oriented skills.</p>
              <p>However, completion of a course does not guarantee employment, internships, salary packages or placement unless a separate written agreement explicitly provides otherwise.</p>
            </Section>
            <Section n={10} title="Cancellation and Refund Policy">
              <List items={['Students should review the course details, fees and applicable refund conditions before enrolment.', 'Cancellation and refund requests must be submitted to the institute in writing.', 'Refund eligibility, deductions and processing timelines will be determined according to the refund policy communicated at the time of admission and applicable law.', 'No refund restriction under these terms will override any mandatory legal rights.']} />
              <p>See our <Link to="/refund-policy" className="font-semibold text-royal underline">Refund &amp; Cancellation Policy</Link>.</p>
            </Section>
            <Section n={11} title="Website Usage">
              <p>Visitors agree not to:</p>
              <List items={['Use the website for unlawful activities.', 'Submit false or misleading information.', 'Attempt unauthorized access to website systems.', 'Copy or misuse website content without permission.', 'Disrupt website operations or services.']} />
            </Section>
            <Section n={12} title="Privacy and Personal Information">
              <p>Personal information collected through our website or admission forms will be handled according to our <Link to="/privacy-policy" className="font-semibold text-royal underline">Privacy Policy</Link> and applicable Indian data protection laws.</p>
              <p>Please read our Privacy Policy to understand how your information is collected and used.</p>
            </Section>
            <Section n={13} title="Institute Registration and Recognition">
              <p>AJ Edutech Pvt Ltd is a company registered with the Ministry of Corporate Affairs, Government of India.</p>
              <p>Company registration does not, by itself, mean that every course offered by the institute is approved, accredited or affiliated by a government authority.</p>
              <p>Any specific course recognition or accreditation will be represented separately where applicable.</p>
            </Section>
            <Section n={14} title="Changes to Terms and Conditions">
              <p>AJ Edutech Pvt Ltd may update these Terms and Conditions when necessary.</p>
              <p>Updated terms will be published on our website. Continued use of our website or services after applicable changes will be subject to the revised terms, as permitted by law.</p>
            </Section>
            <Section n={15} title="Limitation of Liability">
              <p>AJ Edutech Pvt Ltd will take reasonable steps to provide educational services and maintain website functionality.</p>
              <p>Nothing in these terms excludes or limits liability that cannot legally be excluded or limited under applicable law.</p>
            </Section>
            <Section n={16} title="Governing Law and Jurisdiction">
              <p>These Terms and Conditions shall be governed by the laws of India.</p>
              <p>Any disputes will be handled by the competent courts having jurisdiction in Chandigarh, subject to applicable law.</p>
            </Section>
            <Section n={17} title="Contact Information">
              <p>For questions regarding these Terms and Conditions, please contact:</p>
              <p className="font-semibold text-navy">AJ EDUTECH PVT LTD</p>
              <ul className="space-y-1">
                <li><b>Address:</b> {SITE.address}</li>
                <li><b>Email:</b> <a className="font-semibold text-royal underline" href="mailto:info@ajedutech.org">info@ajedutech.org</a></li>
                <li><b>Phone:</b> {SITE.phones.join(', ')}</li>
                <li><b>Website:</b> www.ajedutech.org</li>
              </ul>
            </Section>
          </article>
        </div>
      </section>
    </>
  )
}

import PageHero from '../components/PageHero'
import { useSeo } from '../lib/seo'
import { SITE } from '../data/site'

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

export default function PrivacyPolicy() {
  useSeo({ title: 'Privacy Policy', description: 'How AJ Edutech Pvt Ltd collects, uses, stores and protects personal information.' })
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" text="AJ Edutech Pvt Ltd · Last updated: December 2026" />
      <section className="bg-mist pb-24">
        <div className="container-x">
          <article className="card mx-auto max-w-3xl p-8 text-base leading-relaxed text-slate-soft sm:p-10">
            <Section n={1} title="Introduction">
              <p>Welcome to AJ Edutech Pvt Ltd. We respect the privacy of our students, parents, website visitors and prospective learners.</p>
              <p>This Privacy Policy explains how AJ Edutech Pvt Ltd collects, uses, stores and protects personal information when you visit our website, submit an enquiry form or contact our institute.</p>
            </Section>
            <Section n={2} title="Information We Collect">
              <p>We may collect the following information:</p>
              <List items={['Full Name', 'Mobile Number', 'Email Address', 'Interested Course', 'Preferred Learning Mode', 'Enquiry Messages', 'Admission and registration information, where applicable.']} />
              <p>We may also collect basic technical information, such as browser type and website usage data, where applicable.</p>
            </Section>
            <Section n={3} title="How We Use Your Information">
              <p>We use the collected information for:</p>
              <List items={['Responding to course enquiries.', 'Providing information about AI and other technology courses.', 'Processing student admission enquiries.', 'Communicating course fees, schedules and batches.', 'Providing educational updates and support.', 'Improving our website and educational services.']} />
            </Section>
            <Section n={4} title="Data Protection and Security">
              <p>AJ Edutech Pvt Ltd takes reasonable measures to protect personal information against unauthorized access, misuse, loss, alteration or disclosure.</p>
              <p>We aim to keep student and visitor information secure and accessible only to authorized persons who need it for legitimate institutional purposes.</p>
            </Section>
            <Section n={5} title="Sharing of Personal Information">
              <p>We do not sell or rent personal information to third parties.</p>
              <p>We may share relevant information with authorized service providers when necessary to operate our website, manage enquiries or provide educational services, subject to appropriate safeguards and applicable law.</p>
              <p>We may also disclose information when required by applicable law or a lawful government request.</p>
            </Section>
            <Section n={6} title="Cookies and Website Tracking">
              <p>Our website may use cookies or similar technologies to improve website performance, understand visitor activity and enhance the user experience.</p>
              <p>Visitors can manage cookies through their browser settings, where available.</p>
            </Section>
            <Section n={7} title="Data Retention">
              <p>We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, meet institutional requirements and comply with applicable legal obligations.</p>
            </Section>
            <Section n={8} title="Your Privacy Rights">
              <p>Subject to applicable law, individuals may have the right to:</p>
              <List items={['Request access to their personal information.', 'Request correction of inaccurate information.', 'Request deletion of personal information where applicable.', 'Withdraw consent for data processing.', 'Raise questions or complaints about the use of their information.']} />
              <p>You can contact our institute to make a privacy-related request.</p>
            </Section>
            <Section n={9} title="Children's Privacy">
              <p>We take special care when handling information relating to students under 18 years of age.</p>
              <p>Where required by applicable law, we obtain verifiable parental or lawful guardian consent before processing children's personal information.</p>
            </Section>
            <Section n={10} title="Third-Party Websites">
              <p>Our website may contain links to third-party websites or services. AJ Edutech Pvt Ltd is not responsible for the privacy policies or practices of external websites.</p>
              <p>We encourage visitors to review the privacy policies of those websites.</p>
            </Section>
            <Section n={11} title="Changes to This Privacy Policy">
              <p>AJ Edutech Pvt Ltd reserves the right to update this Privacy Policy when necessary.</p>
              <p>Any changes will be published on this page along with the updated revision date.</p>
            </Section>
            <Section n={12} title="Contact Us">
              <p>For questions, concerns or requests regarding this Privacy Policy, please contact us:</p>
              <p className="font-semibold text-navy">AJ EDUTECH PVT LTD</p>
              <ul className="space-y-1">
                <li><b>Address:</b> {SITE.address}</li>
                <li><b>Email:</b> <a className="font-semibold text-royal underline" href="mailto:info@ajedutech.org">info@ajedutech.org</a></li>
                <li><b>Phone:</b> {SITE.phones.join(', ')}</li>
                <li><b>Website:</b> www.ajedutech.org</li>
              </ul>
              <p>We are committed to respecting your privacy and handling your personal information responsibly.</p>
            </Section>
          </article>
        </div>
      </section>
    </>
  )
}

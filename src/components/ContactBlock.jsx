import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { SITE } from '../data/site'
import { waLink, GENERAL_WA } from '../lib/whatsapp'
import EnquiryForm from './EnquiryForm'
import { WhatsAppIcon, SOCIAL_ICONS, SOCIAL_STYLES } from './Icon'

export default function ContactBlock({ source = 'Contact' }) {
  const items = [
    { icon: Phone, label: 'Phone', phones: SITE.phones },
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: SITE.addressLabel, value: SITE.address },
    { icon: Clock, label: 'Hours', value: SITE.hours },
  ]
  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="flex flex-col gap-4 lg:col-span-2">
        {items.map((i) => (
          <div key={i.label} className="card flex items-start gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal"><i.icon className="h-5 w-5" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-soft">{i.label}</p>
              {i.phones ? (
                <div className="flex flex-col">
                  {i.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="font-semibold text-navy hover:text-royal">{p}</a>)}
                </div>
              ) : i.href ? <a href={i.href} className="font-semibold text-navy hover:text-royal">{i.value}</a> : <p className="font-semibold text-navy">{i.value}</p>}
            </div>
          </div>
        ))}
        <div className="grid gap-3 sm:grid-cols-2">
          <a href={waLink(GENERAL_WA)} target="_blank" rel="noopener noreferrer" className="btn-wa w-full !py-3.5"><WhatsAppIcon /> Chat on WhatsApp</a>
          <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="btn-blue w-full !py-3.5"><Phone className="h-4 w-4" /> Call Now</a>
        </div>
        <div className="card min-h-56 flex-1 overflow-hidden">
          <iframe
            title="AJ Edutech location map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
            className="h-full min-h-56 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:col-span-3">
        <div className="card p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-navy">Send us an enquiry</h3>
          <p className="mb-6 mt-1 text-slate-soft">Interested in joining AJ Edutech? Fill out the form and our admission team will contact you.</p>
          <EnquiryForm source={source} />
        </div>
        <div className="card p-6 sm:p-8">
          <h3 className="font-display text-xl font-bold text-navy">Connect with us</h3>
          <p className="mt-1 text-sm text-slate-soft">Latest updates on courses, admissions and career opportunities.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {SITE.socials.map((s) => {
              const I = SOCIAL_ICONS[s.name]
              return (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 font-semibold text-navy transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white ${SOCIAL_STYLES[s.name].bg}`}><I className="h-4.5 w-4.5" /></span>
                  <span>{s.name}</span>
                  <span className="ml-auto truncate text-xs font-normal text-slate-soft sm:hidden">{s.handle}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

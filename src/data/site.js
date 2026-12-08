// Central site settings. Replace placeholder values with real details before going live.
export const SITE = {
  name: 'AJ EDUTECH PRIVATE LIMITED',
  // Shown in the logo (footer / admin login) and the Home page banner.
  approval: { label: 'Approved by:', text: 'Ministry of Corporate Affairs, India.' },
  cin: '', // TODO: add Corporate Identification Number (CIN) from the incorporation certificate
  shortName: 'AJ Edutech',
  tagline: 'Learn Today • Build Skills • Create Tomorrow',
  url: 'https://ajedutech.in', // TODO: real domain
  // WhatsApp number in international format, digits only (e.g. 919876543210)
  whatsapp: '919041188399',
  phones: ['+91 90411 88399', '+91 90411 88499'],
  get phone() { return this.phones[0] },
  email: 'info@ajedutech.in', // TODO: real email
  addressLabel: 'Head Office – Chandigarh',
  address: 'SCO 90, First Floor, Sector 40-C, Chandigarh, India',
  mapQuery: 'SCO 90, Sector 40-C, Chandigarh',
  hours: 'Mon – Sat · 10:00 AM – 6:00 PM',
  // Short campus label used on the course-length badges.
  campus: 'Sector 40-C',
  campusCity: 'Chandigarh',
  mission: 'Empowering Education for a Better Tomorrow.',
  socials: [
    { name: 'Instagram', handle: '@admin.ajedutech', cta: 'Follow', blurb: 'Reels, student work, batch updates and behind-the-scenes from class.', url: 'https://www.instagram.com/admin.ajedutech/' },
    { name: 'Facebook', handle: 'AJ Edutech', cta: 'Like page', blurb: 'Admissions news, events, workshops and announcements.', url: 'https://www.facebook.com/profile.php?id=61597032066849' },
    { name: 'LinkedIn', handle: 'AJ Edutech AI Institute', cta: 'Connect', blurb: 'Tech insights, placements and career opportunities.', url: 'https://www.linkedin.com/in/aj-edutech-ai-institute-a38046454/' },
  ],
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/courses/artificial-intelligence', label: 'AI Program' },
  { to: '/projects', label: 'Projects' },
  { to: '/course-finder', label: 'Course Finder' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export const LEAD_STATUSES = ['New', 'Contacted', 'Demo Scheduled', 'Interested', 'Enrolled', 'Closed']
export const LEAD_SOURCES = ['Website', 'Course Page', 'Course Finder', 'Contact', 'WhatsApp']
export const TRAINING_MODES = ['Online', 'Offline', 'Weekend']

// Course-length options shown as animated badges (Home + Courses pages).
export const DURATIONS = [
  { value: 4, months: 4, unit: 'Months', title: 'Fast-Track', text: 'Core skills and a starter project — ideal if you want to get job-ready quickly.' },
  { value: 6, months: 6, unit: 'Months', title: 'Professional', text: 'The complete curriculum with live projects and mentor support.' },
  { value: 1, months: 12, unit: 'Year', title: 'Advanced Diploma', text: 'In-depth training, multiple projects and a strong career portfolio.' },
]

// All-courses package price (₹) for each course length, in months. Shown as an offer
// against the total of the individual course fees.
export const PACKAGE_FEES = { 4: 60000, 6: 80000, 12: 150000 }

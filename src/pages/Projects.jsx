import PageHero from '../components/PageHero'
import ProjectGallery from '../components/ProjectGallery'
import { AdmissionCTA } from './Home'
import { useSeo } from '../lib/seo'

export default function Projects() {
  useSeo({ title: 'Student Projects', description: 'Projects students build at AJ Edutech — AI chatbots, ML models, websites, APIs and marketing dashboards.' })
  return (
    <>
      <PageHero eyebrow="Live Projects" title="Learn by building real projects" text="Every course includes hands-on projects. Here are examples of what students build while learning." />
      <section className="bg-mist pb-24"><div className="container-x"><ProjectGallery /></div></section>
      <div className="pt-24"><AdmissionCTA /></div>
    </>
  )
}

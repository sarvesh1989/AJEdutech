import { Quote } from 'lucide-react'
import Reveal from './Reveal'

export default function ChairmanMessage({ className = 'bg-white py-24' }) {
  return (
    <section className={className} id="chairman">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-gold" aria-hidden="true" />
          <img
            src="/chairman.jpg"
            alt="Dr. A S Randhawa, Director of AJ Edutech Pvt. Ltd."
            width="900"
            height="900"
            loading="lazy"
            className="relative aspect-square w-full rounded-3xl object-cover shadow-[0_24px_48px_-20px_rgba(7,26,61,0.45)]"
          />
          <div className="absolute -bottom-8 left-6 rounded-2xl bg-navy px-5 py-3 text-white shadow-lg">
            <p className="font-display text-sm font-bold">Dr. A S Randhawa</p>
            <p className="text-xs text-gold">Director, AJ Edutech Pvt. Ltd.</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-6 lg:mt-0">
          <span className="eyebrow">Director’s Message</span>
          <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
            Welcome to AJ Edutech Pvt. Ltd.!
          </h2>
          <div className="relative mt-6 space-y-4 text-base leading-relaxed text-slate-soft sm:text-lg">
            <Quote className="absolute -left-2 -top-3 h-10 w-10 -translate-x-full text-gold/60 max-lg:hidden" aria-hidden="true" />
            <p>
              It gives me immense pleasure to welcome you to AJ Edutech Pvt. Ltd., where we believe that Artificial
              Intelligence is not just the future—it is transforming the world today.
            </p>
            <p>
              Our mission is to empower students and professionals with the knowledge, practical skills, and confidence
              needed to succeed in the rapidly evolving world of technology. We are committed to delivering quality
              education, industry-oriented training, and hands-on learning experiences in Artificial Intelligence,
              Machine Learning, Data Science, and other emerging technologies.
            </p>
            <p>
              We believe that every individual has the potential to achieve excellence. Our goal is not only to teach
              technology but also to develop creativity, innovation, critical thinking, and problem-solving abilities.
            </p>
            <p>
              We encourage our students to think beyond boundaries, embrace challenges, explore new opportunities, and
              become future-ready professionals. Through continuous learning and practical exposure, we aim to bridge
              the gap between education and industry requirements.
            </p>
            <p>
              I invite you to become a part of our journey as we work together to create innovative minds and build a
              smarter, technology-driven future.
            </p>
          </div>
          <div className="mt-7 rounded-2xl border-l-4 border-gold bg-mist px-5 py-4">
            <p className="font-display text-lg font-bold text-navy">
              Learn Today. Innovate Tomorrow. Lead the Future.
            </p>
          </div>
          <div className="mt-7">
            <p className="italic text-slate-soft">Warm regards,</p>
            <p className="mt-1 font-display text-lg font-bold text-navy">Dr. A S Randhawa</p>
            <p className="text-sm text-slate-soft">Director, AJ Edutech Pvt. Ltd.</p>
            <p className="mt-1 text-sm italic text-slate-soft">Empowering Minds. Transforming Futures.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

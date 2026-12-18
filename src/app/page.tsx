import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CapList from '@/components/CapList'
import Faq, { type FaqItem } from '@/components/Faq'
import Reveal from '@/components/Reveal'

const steps = [
  ['Requirement', 'We study the user requirement and operational context before recommending a solution.'],
  ['Sourcing', 'Dependable procurement of suitable equipment and technology from trusted sources.'],
  [<>Installation &amp; commissioning</>, 'On-site installation, testing and calibration through to acceptance.'],
  [<>Repair &amp; maintenance</>, 'Ongoing technical support to keep equipment available and serviceable.'],
] as const

const why = [
  ['Rooted in service', 'Founded by a former IAF Wing Commander who understands operational requirements first-hand.'],
  ['Defence-focused', 'Built specifically around the needs of the IAF, Navy, Army and Paramilitary Forces.'],
  ['End-to-end support', 'Supply, installation, commissioning, testing, calibration and maintenance under one roof.'],
  ['Indigenous by intent', 'Committed to self-reliance, indigenous manufacturing and long-term partnerships.'],
]

const faq: FaqItem[] = [
  { q: 'Who are your customers?', a: 'We are built around the needs of the Indian Air Force, Indian Navy, Indian Army and Paramilitary Forces.' },
  { q: 'What products and systems do you work with?', a: 'Navigation aids, VHF/UHF communication equipment, drones and associated technologies, along with the technical services that keep them serviceable.' },
  { q: 'Do you only supply equipment, or also install it?', a: 'Both. We support the full lifecycle: supply, installation, commissioning, testing and calibration through to acceptance.' },
  { q: 'Can you repair existing communication equipment?', a: 'Yes. We provide technical assistance for wireless communication equipment to help maintain availability and serviceability.' },
  { q: 'Is Honey Badger TTPS a registered company?', a: 'Yes. Honey Badger TTPS Private Limited is a registered company, CIN U85220KA2025PTC206211, with offices in Noida and Bangalore.' },
  { q: 'How do I raise an enquiry or requirement?', a: 'Use the “Start an enquiry” button or write to us, and we will study your requirement and operational context first.' },
]

const Arrow = () => <span aria-hidden="true">→</span>

export default function Home() {
  return (
    <>
      <Header />

      <main id="top">
        <section className="hero container">
          <h1 className="hero-title">
            {['Equipment and', 'support for India\u2019s', 'armed forces.'].map((l, i) => (
              <span className="hero-line" key={l}>
                <span style={{ '--i': i } as React.CSSProperties}>{l}</span>
              </span>
            ))}
          </h1>
          <div className="hero-row hero-fade" style={{ '--i': 4 } as React.CSSProperties}>
            <p className="lede">
              Navigation aids, VHF/UHF communication, drones and the technical services that keep them serviceable, from supply to commissioning.
            </p>
            <div className="btn-row">
              <Link href="/capabilities" className="btn btn-dark">Our capabilities</Link>
              <Link href="/contact" className="btn btn-outline">Contact</Link>
            </div>
          </div>
          <Reveal variant="image" className="hero-img">
            <Image src="/images/hero.png" alt="Radar and communication tower at an air force base at dusk" width={1376} height={768} priority sizes="(max-width: 1320px) 100vw, 1272px" />
          </Reveal>
        </section>

        <section className="container split about">
          <Reveal className="label">About us</Reveal>
          <div>
            <Reveal as="p" className="statement">
              Honey Badger TTPS provides technology, equipment and technical support for defence and other demanding operational applications, with a focus on Indian Air Force and wider defence-sector requirements.
            </Reveal>
            <Reveal delay={120}>
              <Link href="/company" className="link">Read more about the company <Arrow /></Link>
            </Reveal>
          </div>
        </section>

        <section className="caps">
          <div className="container">
            <div className="caps-head">
              <Reveal as="h2" className="h-xl">Capabilities</Reveal>
              <Reveal delay={100}><Link href="/capabilities" className="link muted">All capabilities <Arrow /></Link></Reveal>
            </div>
            <CapList linkTo="/capabilities" />
            <div className="photos">
              <Reveal variant="image">
                <figure>
                  <Image src="/images/repair.png" alt="Technician repairing wireless communication equipment" width={1200} height={896} sizes="(max-width: 800px) 100vw, 624px" />
                  <figcaption>Repair and maintenance of wireless communication equipment</figcaption>
                </figure>
              </Reveal>
              <Reveal variant="image" delay={140}>
                <figure>
                  <Image src="/images/drone.png" alt="Drone flying over open terrain" width={1200} height={896} sizes="(max-width: 800px) 100vw, 624px" />
                  <figcaption>Drone procurement for defined user requirements</figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="white how">
          <div className="container split">
            <Reveal className="label">How we work</Reveal>
            <Reveal as="h2" className="h-lg" delay={80}>One partner across the full equipment lifecycle.</Reveal>
          </div>
          <div className="container steps">
            {steps.map(([t, d], i) => (
              <Reveal className="step" key={i} delay={i * 110}>
                <small>Step {i + 1}</small>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="container split why">
          <Reveal className="label">Why Honey Badger</Reveal>
          <div className="why-grid">
            {why.map(([t, d], i) => (
              <Reveal variant="line" className="why-item" key={t} delay={i * 100}>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="white serve">
          <div className="container split">
            <Reveal className="label">Who we serve</Reveal>
            <ul className="serve-grid">
              {['Indian Air Force', 'Indian Navy', 'Indian Army', 'Paramilitary Forces'].map((s, i) => (
                <Reveal as="li" variant="line" key={s} delay={i * 90}>{s}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="container faq">
          <div className="faq-side">
            <Reveal className="label">FAQ</Reveal>
            <Reveal as="h2" className="h-md" delay={80}>Common questions.</Reveal>
            <Reveal as="p" className="small muted" delay={160}>
              Can&apos;t find an answer? <Link href="/contact" className="ink">Contact our team</Link>.
            </Reveal>
          </div>
          <Faq items={faq} />
        </section>
      </main>

      <Footer />
    </>
  )
}

import Image from 'next/image'
import Faq, { type FaqItem } from '@/components/Faq'
import Reveal from '@/components/Reveal'

const capabilities = [
  ['Navigation Aids', 'Supply, installation and commissioning support for navigation aid systems, including projects serving defence aviation requirements.'],
  ['VHF & UHF Communication', 'Supply, repair and support of static and mobile wireless VHF/UHF communication equipment and systems.'],
  ['Drone Solutions', 'Procurement support for drones and related equipment, with a focus on suitable technology for defined user requirements.'],
  ['Technology & Integration', 'Sourcing and coordination of communication systems and associated technologies, including installation and commissioning support.'],
  ['Repair & Maintenance', 'Technical assistance for wireless communication equipment, helping customers maintain equipment availability and serviceability.'],
]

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
  { q: 'Is Honey Badger TTPS a registered company?', a: 'Honey Badger TTPS Private Limited is based in Noida, Uttar Pradesh. Contact our team for company credentials.' },
  { q: 'How do I raise an enquiry or requirement?', a: 'Use the “Start an enquiry” button or write to us, and we will study your requirement and operational context first.' },
]

const Arrow = () => <span aria-hidden="true">→</span>

export default function Home() {
  return (
    <>
      <header className="nav hero-fade">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <Image src="/images/logo.png" alt="" width={206} height={223} className="brand-logo" priority />
            <span>Honey Badger TTPS</span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#company">Company</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#leadership">Leadership</a>
          </nav>
          <a href="#contact" className="btn btn-dark btn-sm">Contact us</a>
        </div>
      </header>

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
              <a href="#capabilities" className="btn btn-dark">Our capabilities</a>
              <a href="#contact" className="btn btn-outline">Contact</a>
            </div>
          </div>
          <Reveal variant="image" className="hero-img">
            <Image src="/images/hero.png" alt="Radar and communication tower at an air force base at dusk" width={1376} height={768} priority sizes="(max-width: 1320px) 100vw, 1272px" />
          </Reveal>
        </section>

        <section className="container split" id="company">
          <Reveal className="label">About us</Reveal>
          <div>
            <Reveal as="p" className="statement">
              Honey Badger TTPS provides technology, equipment and technical support for defence and other demanding operational applications, with a focus on Indian Air Force and wider defence-sector requirements.
            </Reveal>
            <Reveal delay={120}>
              <a href="#company" className="link">Read more about the company <Arrow /></a>
            </Reveal>
          </div>
        </section>

        <section className="caps" id="capabilities">
          <div className="container">
            <div className="caps-head">
              <Reveal as="h2" className="h-xl">Capabilities</Reveal>
              <Reveal delay={100}><a href="#capabilities" className="link muted">All capabilities <Arrow /></a></Reveal>
            </div>
            <ol className="cap-list">
              {capabilities.map(([t, d], i) => (
                <Reveal as="li" variant="line" delay={i * 80} className="cap-row" key={t}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <span className="cap-arrow"><Arrow /></span>
                </Reveal>
              ))}
            </ol>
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

        <section className="white">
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

        <section className="container split why" id="leadership">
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
              Can&apos;t find an answer? <a href="#contact" className="ink">Contact our team</a>.
            </Reveal>
          </div>
          <Faq items={faq} />
        </section>
      </main>

      <footer className="dark" id="contact">
        <div className="container">
          <div className="cta">
            <Reveal as="h2" className="h-lg">Have a requirement? Let&apos;s talk.</Reveal>
            <Reveal delay={120}>
              <a href="mailto:info@honeybadgerttps.com" className="btn btn-light">Start an enquiry <Arrow /></a>
            </Reveal>
          </div>
          <Reveal variant="line" className="rule" />
          <Reveal className="foot-cols" delay={100}>
            <div>
              <h4>Honey Badger TTPS Pvt Ltd</h4>
              <p>First Floor, B-128, Sector-2<br />Noida, Uttar Pradesh</p>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#company">Company</a></li>
                <li><a href="#capabilities">Capabilities</a></li>
                <li><a href="#leadership">Leadership</a></li>
                <li><a href="#company">Credentials</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <p><a href="tel:+918296473184">+91 82964 73184</a><br /><a href="mailto:info@honeybadgerttps.com">info@honeybadgerttps.com*</a></p>
            </div>
            <div>
              <h4>Follow</h4>
              <p><a href="#">LinkedIn</a><br /><a href="#">X</a></p>
            </div>
          </Reveal>
          <p className="copy">© 2026 Honey Badger TTPS Private Limited</p>
        </div>
      </footer>
    </>
  )
}

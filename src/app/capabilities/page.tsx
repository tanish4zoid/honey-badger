import type { Metadata } from 'next'
import Image from 'next/image'
import CapList from '@/components/CapList'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import PageHead from '@/components/PageHead'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = { title: 'Capabilities — Honey Badger TTPS' }

const areas = [
  ['Supply', 'Dependable sourcing of equipment and systems.'],
  ['Installation, Commissioning & Testing', 'On-site support through to acceptance.'],
  ['Calibrations', 'Keeping equipment accurate and mission-ready.'],
]

export default function Capabilities() {
  return (
    <>
      <Header />
      <main>
        <PageHead lines={['Capabilities, offered', 'and planned.']} side="We source, integrate, commission and maintain the systems operators depend on." />
        <section className="container sub-caps">
          <CapList />
          <div className="photos photos-flush">
            <Reveal variant="image">
              <Image src="/images/cap-left.png" alt="Drone flying over open terrain" width={1200} height={896} sizes="(max-width: 800px) 100vw, 624px" />
            </Reveal>
            <Reveal variant="image" delay={140}>
              <Image src="/images/cap-right.png" alt="Technician repairing wireless communication equipment" width={1200} height={896} sizes="(max-width: 800px) 100vw, 624px" />
            </Reveal>
          </div>
        </section>
        <section className="white">
          <div className="container split tight">
            <Reveal className="label">Key business areas</Reveal>
            <div className="areas">
              {areas.map(([t, d], i) => (
                <Reveal key={t} delay={i * 100}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="container split tight">
            <Reveal className="label">Target customers</Reveal>
            <ul className="serve-grid">
              {['Indian Air Force', 'Indian Navy', 'Indian Army', 'Paramilitary Forces'].map((s, i) => (
                <Reveal as="li" variant="line" key={s} delay={i * 90}>{s}</Reveal>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

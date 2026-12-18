import type { Metadata } from 'next'
import Image from 'next/image'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import PageHead from '@/components/PageHead'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = { title: 'Company — Honey Badger TTPS' }

export default function Company() {
  return (
    <>
      <Header />
      <main>
        <PageHead lines={['Built around', 'operational readiness.']} side="A Noida-based defence technology and services company." />
        <section className="container">
          <Reveal variant="image" className="hero-img" delay={300}>
            <Image src="/images/hero.png" alt="Radar and communication tower at an air force base at dusk" width={1376} height={768} priority sizes="(max-width: 1320px) 100vw, 1272px" />
          </Reveal>
        </section>
        <section className="container split overview">
          <Reveal className="label">Overview</Reveal>
          <div className="prose">
            <Reveal as="p">Honey Badger TTPS Private Limited is focused on providing technology, equipment and technical support for defence and other demanding operational applications, with a focus on supporting Indian Air Force and wider defence-sector requirements.</Reveal>
            <Reveal as="p" delay={100}>Our areas of work include navigation aids, wireless communication systems, drones and associated communication technologies.</Reveal>
            <Reveal as="p" delay={200}>We aim to support customers through dependable sourcing, system integration, installation, commissioning, repair and maintenance services.</Reveal>
          </div>
        </section>
        <section className="white">
          <div className="container vm">
            <Reveal>
              <span className="label">Vision</span>
              <h2>To emerge as a trusted, innovative and globally competitive defence solutions provider, contributing to India&apos;s national security and strategic capabilities through indigenous technologies, engineering excellence and reliable defence services.</h2>
              <p>Our vision is to support the Indian Armed Forces and other strategic organisations by delivering innovative, cost-effective and dependable solutions that strengthen operational readiness, technological self-reliance and national defence capabilities.</p>
            </Reveal>
            <Reveal delay={150}>
              <span className="label">Mission</span>
              <h2>To deliver high-quality, technology-driven and mission-oriented solutions to Defence Services and strategic organisations by combining innovation, indigenous capabilities, technical expertise and operational excellence.</h2>
              <p>We are committed to developing sustainable defence solutions, promoting indigenous manufacturing, adopting emerging technologies and establishing long-term partnerships with defence organisations, government agencies, research institutions and industry stakeholders.</p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

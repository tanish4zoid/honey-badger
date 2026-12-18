import type { Metadata } from 'next'
import Image from 'next/image'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import PageHead from '@/components/PageHead'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = { title: 'Leadership — Honey Badger TTPS' }

const people = [
  {
    name: 'Wg Cdr Dharmendra Chaturvedi (Retd.)',
    role: 'Founder & Director',
    bio: 'He served in the Indian Air Force from 2003 to 2022, looking after air traffic electronics, navigation aids, radar and communications across IAF bases. He then served as Project Director for the modernisation of airfield infrastructure across 30 IAF stations (2022–2024).',
    sections: [
      ['Core Skills', [
        'Project & Program Management (Defence & Aviation)',
        'Radar, Radio & Airfield Systems (Russian, French, Italian origin)',
        'Technical Operations & Maintenance (Air Force Bases & Naval Yards)',
      ]],
      ['Education and Specialized Training', [
        'Aeronautical Engineer (ISO 9001 Certified) Radar Systems',
        '(ATCR-4TB, ATCR-33S, PAR-2080, SRE-TA10K, PAR-TRS 2310, RSP-10 SRE, PAR RSP-10, PAR RP3F, P-12, P-18 and INDRA MK-1)',
        'Digital Mobile Tropo Terminals (DMTT) Advanced Info Warfare & Cyber Crime',
      ]],
    ] as [string, string[]][],
  },
  {
    name: 'Mrs Laxmi Chaturvedi',
    role: 'Co-Founder & Director',
    bio: 'Leads administration, operations and business development, ensuring dependable delivery and long-term customer relationships. [Placeholder: add background and responsibilities.]',
  },
]

export default function Leadership() {
  return (
    <>
      <Header />
      <main>
        <PageHead lines={['Leadership.']} side="Experience grounded in service." />
        <section className="container people">
          {people.map((p, i) => (
            <article key={p.name}>
              <Reveal variant="image" delay={i * 150}>
                {/* The supplied design uses the same portrait for both — replace the second with the co-founder's photo. */}
                <Image src="/images/leader0.png" alt={p.name} width={828} height={1017} sizes="(max-width: 800px) 100vw, 624px" />
              </Reveal>
              <Reveal delay={i * 150 + 150}>
                <h2>{p.name}</h2>
                <span className="role">{p.role}</span>
                <p>{p.bio}</p>
                {p.sections?.map(([h, items]) => (
                  <div className="bio-sec" key={h}>
                    <h3>{h}</h3>
                    <ul>{items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </div>
                ))}
              </Reveal>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}

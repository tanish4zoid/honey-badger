import type { Metadata } from 'next'
import Image from 'next/image'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import PageHead from '@/components/PageHead'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = { title: 'Leadership — Honey Badger TTPS' }

const people = [
  {
    name: 'Wg Cdr Dharmendra Chaturvedi',
    role: 'Founder & Director',
    bio: 'A former Indian Air Force officer bringing first-hand understanding of operational requirements in defence aviation, navigation aids and communication systems. [Placeholder: add years of service, specialisations and key appointments.]',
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
              </Reveal>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}

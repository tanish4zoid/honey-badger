import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import PageHead from '@/components/PageHead'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = { title: 'Contact — Honey Badger TTPS' }

export default function Contact() {
  return (
    <>
      <Header />
      <main>
        <PageHead lines={['Get in touch.']} side="Enquiries on supply, installation, commissioning, calibration, repair and maintenance." />
        <section className="container contact">
          <Reveal as="dl" className="details">
            <div><dt>Phone</dt><dd className="big"><a href="tel:+918296473184">+91 82964 73184</a></dd></div>
            <div><dt>Noida office</dt><dd>First Floor, B-128, Sector-2, Noida, Uttar Pradesh</dd></div>
            <div><dt>Registered office</dt><dd>[Registered office address to be added]</dd></div>
            <div><dt>Email</dt><dd><a href="mailto:info@honeybadgerttps.com">info@honeybadgerttps.com*</a></dd></div>
          </Reveal>
          <Reveal delay={150}><ContactForm /></Reveal>
        </section>
      </main>
      <Footer />
    </>
  )
}

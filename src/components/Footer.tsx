import Link from 'next/link'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="dark" id="footer">
      <div className="container">
        <div className="cta">
          <Reveal as="h2" className="h-lg">Have a requirement? Let&apos;s talk.</Reveal>
          <Reveal delay={120}>
            <Link href="/contact" className="btn btn-light">Start an enquiry <span aria-hidden="true">→</span></Link>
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
              <li><Link href="/company">Company</Link></li>
              <li><Link href="/capabilities">Capabilities</Link></li>
              <li><Link href="/leadership">Leadership</Link></li>
              <li><Link href="/company">Credentials</Link></li>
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
  )
}

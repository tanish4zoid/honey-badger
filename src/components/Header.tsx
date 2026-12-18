import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="nav hero-fade">
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <Image src="/images/logo.png" alt="" width={252} height={270} className="brand-logo" priority />
          <span>Honey Badger TTPS</span>
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <Link href="/company">Company</Link>
          <Link href="/capabilities">Capabilities</Link>
          <Link href="/leadership">Leadership</Link>
        </nav>
        <Link href="/contact" className="btn btn-dark btn-sm">Contact us</Link>
      </div>
    </header>
  )
}

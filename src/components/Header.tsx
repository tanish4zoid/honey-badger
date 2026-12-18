'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const links = [
  ['/company', 'Company'],
  ['/capabilities', 'Capabilities'],
  ['/leadership', 'Leadership'],
] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`nav hero-fade${open ? ' menu-open' : ''}`}>
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <Image src="/images/logo.png" alt="" width={252} height={270} className="brand-logo" priority />
          <span>Honey Badger TTPS</span>
        </Link>
        <nav className="nav-links" aria-label="Primary">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="nav-right">
          <Link href="/contact" className="btn btn-dark btn-sm nav-contact">Contact us</Link>
          <button
            className="burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" aria-hidden={!open}>
        <div className="container">
          {[...links, ['/contact', 'Contact us'] as const].map(([href, label], i) => (
            <Link key={href} href={href} tabIndex={open ? 0 : -1} style={{ '--i': i } as React.CSSProperties}>
              {label}<span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}

import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  title: 'Honey Badger TTPS — Equipment and support for India’s armed forces',
  description:
    'Navigation aids, VHF/UHF communication, drones and the technical services that keep them serviceable, from supply to commissioning.',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <noscript>
          <style>{`.reveal,.hero-line>span,.hero-fade{opacity:1!important;transform:none!important}.reveal-line::before{transform:none!important}.reveal-image::after{display:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  )
}

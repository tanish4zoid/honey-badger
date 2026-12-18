'use client'

import { useState } from 'react'
import Reveal from './Reveal'

export type FaqItem = { q: string; a: string }

export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <ul className="faq-list">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <Reveal as="li" key={it.q} delay={i * 70} variant="line" className={`faq-item${isOpen ? ' open' : ''}`}>
            <button
              className="faq-q"
              aria-expanded={isOpen}
              aria-controls={`faq-a-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{it.q}</span>
              <span className="faq-plus" aria-hidden="true" />
            </button>
            <div className="faq-a" id={`faq-a-${i}`} role="region">
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </Reveal>
        )
      })}
    </ul>
  )
}

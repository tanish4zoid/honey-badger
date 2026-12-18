import type { CSSProperties, ReactNode } from 'react'

export default function PageHead({ lines, side }: { lines: string[]; side?: ReactNode }) {
  return (
    <section className="container page-head">
      <h1 className="page-title">
        {lines.map((l, i) => (
          <span className="hero-line" key={l}>
            <span style={{ '--i': i } as CSSProperties}>{l}</span>
          </span>
        ))}
      </h1>
      {side && <p className="page-side hero-fade" style={{ '--i': 3 } as CSSProperties}>{side}</p>}
    </section>
  )
}

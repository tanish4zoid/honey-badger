import { capabilities } from '@/lib/content'
import Reveal from './Reveal'

export default function CapList() {
  return (
    <ol className="cap-list">
      {capabilities.map(([t, d], i) => (
        <Reveal as="li" variant="line" delay={i * 80} className="cap-row" key={t}>
          <span className="num">{String(i + 1).padStart(2, '0')}</span>
          <h3>{t}</h3>
          <p>{d}</p>
          <span className="cap-arrow" aria-hidden="true">→</span>
        </Reveal>
      ))}
    </ol>
  )
}

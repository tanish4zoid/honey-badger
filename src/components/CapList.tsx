import { capabilities } from '@/lib/content'
import Link from 'next/link'
import Reveal from './Reveal'

export default function CapList({ linkTo }: { linkTo?: string }) {
  return (
    <ol className="cap-list">
      {capabilities.map(([t, d], i) => (
        <Reveal as="li" variant="line" delay={i * 80} className={`cap-row${linkTo ? ' cap-link' : ''}`} key={t}>
          <span className="num">{String(i + 1).padStart(2, '0')}</span>
          <h3>{t}</h3>
          <p>{d}</p>
          {linkTo ? (
            <Link href={linkTo} className="cap-arrow" aria-label={`${t} — view capabilities`}>→</Link>
          ) : (
            <span />
          )}
        </Reveal>
      ))}
    </ol>
  )
}

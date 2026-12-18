'use client'

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

type Variant = 'up' | 'line' | 'image'

type Props = {
  as?: ElementType
  variant?: Variant
  delay?: number
  className?: string
  children?: ReactNode
}

/** Reveals its content once it scrolls into view (CSS in globals.css does the animating). */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant}${shown ? ' is-in' : ''} ${className}`.trim()}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}

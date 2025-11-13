'use client'

import * as React from 'react'

type RevealProps = {
  children: React.ReactNode
  className?: string
  as?: React.ElementType
  offset?: number
  delayMs?: number
}

export function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  offset = 0.1,
  delayMs = 0,
}: RevealProps) {
  const ref = React.useRef<HTMLElement | null>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: offset }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [offset])

  return (
    <Tag
      ref={ref as any}
      className={[
        'transform transition duration-700 ease-out will-change-transform',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        delayMs ? `[transition-delay:${delayMs}ms]` : '',
        className,
      ].join(' ')}
    >
      {children}
    </Tag>
  )
}

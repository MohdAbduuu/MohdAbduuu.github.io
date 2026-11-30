import { useEffect, useState, type ReactNode } from 'react'

export function Reveal({
  children,
  as = 'div',
  className = '',
  delay = 0,
}: {
  children: ReactNode
  as?: 'div' | 'li' | 'p'
  className?: string
  delay?: number
}) {
  const [node, setNode] = useState<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!node || visible) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [node, visible])

  const Tag = as

  return (
    <Tag
      ref={setNode}
      data-visible={visible ? 'true' : 'false'}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}

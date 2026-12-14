import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

type CounterProps = {
  to: number
  from?: number
  duration?: number
  format?: (n: number) => string
}

const defaultFormat = (n: number) => Math.round(n).toLocaleString('en-US')

/** Counts up from `from` to `to` once visible. Writes to the DOM directly to avoid re-renders. */
export function Counter({ to, from = 0, duration = 2, format = defaultFormat }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !isInView) return
    if (reduce) {
      node.textContent = format(to)
      return
    }
    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (node.textContent = format(v)),
    })
    return () => controls.stop()
  }, [isInView, from, to, duration, format, reduce])

  return (
    <span ref={ref} className="tabular-nums">
      {format(from)}
    </span>
  )
}

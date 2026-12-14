import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

const INTERACTIVE = 'a, button, [role="button"], label, select, summary'

/**
 * Pointer follower for mouse users. A small inverting dot that swells over links and
 * buttons, and a red bubble that shows the label of any element with `data-cursor`.
 * The native cursor stays visible.
 */
export function Cursor() {
  const [enabled] = useState(
    () =>
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 700, damping: 50, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 700, damping: 50, mass: 0.35 })
  const [label, setLabel] = useState<string | null>(null)
  const [active, setActive] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null
      setLabel(target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? null)
      setActive(!!target?.closest(INTERACTIVE))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed top-0 left-0 z-[95] mix-blend-difference"
      >
        <motion.div
          className="size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          animate={{ scale: label ? 0 : active ? 4.5 : 1, opacity: visible ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        />
      </motion.div>
      <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed top-0 left-0 z-[96]">
        <motion.div
          className="flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(229,65,47,0.8)]"
          initial={{ scale: 0 }}
          animate={{ scale: label && visible ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 26 }}
        >
          {label}
        </motion.div>
      </motion.div>
    </>
  )
}

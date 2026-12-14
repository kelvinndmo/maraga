import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useIntroDone } from '../lib/intro'
import { easeOutExpo } from '../lib/motion'
import { Eyebrow } from './Eyebrow'
import { SplitText } from './SplitText'

type PageHeaderProps = {
  eyebrow: string
  title: string
  accent?: string
  intro?: ReactNode
  children?: ReactNode
}

/** Dark header used at the top of every inner page. */
export function PageHeader({ eyebrow, title, accent, intro, children }: PageHeaderProps) {
  const introDone = useIntroDone()
  return (
    <section className="grain relative overflow-hidden bg-forest-950 pt-40 pb-20 text-white sm:pt-48 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-sun/25 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-[-10%] size-[36rem] rounded-full bg-brand/30 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={introDone ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: easeOutExpo }}
        >
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </motion.div>
        <h1 className="font-display mt-8 max-w-5xl text-5xl leading-[1.02] font-semibold sm:text-7xl lg:text-8xl">
          <SplitText text={title} immediate delay={0.1} />
          {accent && (
            <>
              {' '}
              <SplitText text={accent} immediate delay={0.35} wordClassName="text-leaf" />
            </>
          )}
        </h1>
        {intro && (
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={introDone ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
            transition={{ duration: 0.9, delay: 0.5, ease: easeOutExpo }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70"
          >
            {intro}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}

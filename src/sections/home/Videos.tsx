import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Play, X } from 'lucide-react'
import { useEffect, useState, type SyntheticEvent } from 'react'
import { Button } from '../../components/Button'
import { Eyebrow } from '../../components/Eyebrow'
import { Reveal } from '../../components/Reveal'
import { SplitText } from '../../components/SplitText'
import { links, videos } from '../../data/site'
import { easeOutExpo, inView } from '../../lib/motion'
import { lockScroll } from '../../lib/scroll'

type Video = (typeof videos)[number]

const thumb = (id: string) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`
// maxresdefault isn't generated for every upload; YouTube serves a 120px grey placeholder instead.
const fallbackThumb = (e: SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget
  if (img.naturalWidth <= 120 && !img.src.includes('hqdefault')) {
    img.src = img.src.replace('maxresdefault', 'hqdefault')
  }
}

export function Videos() {
  const [playing, setPlaying] = useState<Video | null>(null)

  return (
    <section className="bg-paper-dark py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>From the field</Eyebrow>
            </Reveal>
            <h2 className="font-display mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl">
              <SplitText text="Hear it" /> <SplitText text="in his words." delay={0.12} wordClassName="text-brand" />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg text-muted">
                Speeches, policy discussions and campaign updates, straight from our YouTube channel.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Button href={links.youtube} variant="ghost-dark" icon={<ArrowUpRight className="size-4" />}>
              Subscribe on YouTube
            </Button>
          </Reveal>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="mt-14 grid gap-4 md:grid-cols-3 md:grid-rows-2"
        >
          {videos.map((v, i) => (
            <motion.button
              key={v.id}
              type="button"
              onClick={() => setPlaying(v)}
              data-cursor="Play"
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutExpo } },
              }}
              className={`group relative overflow-hidden rounded-[1.75rem] text-left ${
                i === 0 ? 'aspect-video md:col-span-2 md:row-span-2 md:aspect-auto' : 'aspect-video'
              }`}
              aria-label={`Play video: ${v.title}`}
            >
              <motion.div layoutId={`video-${v.id}`} className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-forest-900">
                <img
                  src={thumb(v.id)}
                  onLoad={fallbackThumb}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                />
              </motion.div>
              <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <span
                className={`absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110 group-hover:bg-sun ${
                  i === 0 ? 'size-24' : 'size-16'
                }`}
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-white/20 [animation-duration:2.4s]" />
                <Play className={`${i === 0 ? 'size-8' : 'size-6'} translate-x-0.5 fill-current`} />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="text-xs font-semibold tracking-[0.14em] text-leaf uppercase">Watch</span>
                <span className={`font-display mt-2 block font-semibold text-white ${i === 0 ? 'text-2xl sm:text-4xl' : 'text-xl'}`}>
                  {v.title}
                </span>
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>{playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}</AnimatePresence>
    </section>
  )
}

function VideoModal({ video, onClose }: { video: Video; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    lockScroll(true)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-10" role="dialog" aria-modal aria-label={video.title}>
      <motion.div
        className="absolute inset-0 bg-ink/85 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        layoutId={`video-${video.id}`}
        className="relative aspect-video w-full max-w-6xl overflow-hidden rounded-[1.75rem] bg-black shadow-2xl"
        transition={{ duration: 0.7, ease: easeOutExpo }}
      >
        <motion.iframe
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.5 } }}
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </motion.div>
      <motion.button
        type="button"
        onClick={onClose}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1, transition: { delay: 0.4 } }}
        exit={{ opacity: 0, scale: 0.5 }}
        className="absolute top-5 right-5 flex size-12 items-center justify-center rounded-full bg-white text-ink transition-transform hover:rotate-90"
        aria-label="Close video"
      >
        <X className="size-5" />
      </motion.button>
    </div>
  )
}

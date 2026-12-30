import { ArrowUpRight, Play, X } from 'lucide-react'
import { useEffect, useState, type SyntheticEvent } from 'react'
import { Button } from '../../components/Button'
import { links, videos } from '../../data/site'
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
    <section className="py-16 sm:py-24" aria-labelledby="videos-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="videos-heading" className="font-display text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Hear it from him.
          </h2>
          <Button href={links.youtube} variant="ghost-dark" icon={<ArrowUpRight className="size-4" />}>
            Subscribe on YouTube
          </Button>
        </div>

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {videos.map((v) => (
            <li key={v.id}>
              <button type="button" onClick={() => setPlaying(v)} className="group block w-full text-left" aria-label={`Play video: ${v.title}`}>
                <span className="relative block aspect-video overflow-hidden rounded-lg bg-forest-900">
                  <img src={thumb(v.id)} onLoad={fallbackThumb} alt="" loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-white transition-colors group-hover:bg-sun-soft">
                    <Play className="size-6 translate-x-0.5 fill-current" />
                  </span>
                </span>
                <span className="mt-3 block text-lg leading-snug font-semibold underline-offset-4 group-hover:underline">{v.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}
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
      <button type="button" aria-label="Close video" className="absolute inset-0 cursor-default bg-ink/85" onClick={onClose} />
      <div className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-lg bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-md bg-white text-ink"
        aria-label="Close video"
      >
        <X className="size-5" />
      </button>
    </div>
  )
}

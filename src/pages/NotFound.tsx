import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/Button'

export function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center bg-forest-950 px-4 pt-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-sm font-semibold tracking-[0.08em] text-leaf uppercase">Page not found</p>
        <h1 className="font-display mt-4 text-4xl font-semibold sm:text-5xl">We couldn’t find that page.</h1>
        <p className="mt-4 max-w-xl text-lg text-white/75">The link may be old, or the page may have moved.</p>
        <Button to="/" variant="light" className="mt-8" icon={<ArrowLeft className="size-4" />}>
          Back to the home page
        </Button>
      </div>
    </section>
  )
}

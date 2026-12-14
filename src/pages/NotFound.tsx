import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/Button'
import { SplitText } from '../components/SplitText'

export function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-forest-950 px-4 text-center text-white">
      <div>
        <p className="font-display text-[10rem] leading-none font-semibold text-sun">404</p>
        <h1 className="font-display mt-4 text-4xl font-semibold sm:text-5xl">
          <SplitText text="This page needs a reset." immediate />
        </h1>
        <div className="mt-10">
          <Button to="/" variant="light" icon={<ArrowLeft className="size-4" />}>
            Back home
          </Button>
        </div>
      </div>
    </section>
  )
}

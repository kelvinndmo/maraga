import { CountiesMap } from '../sections/home/CountiesMap'
import { FeaturedStatement } from '../sections/home/FeaturedStatement'
import { Hero } from '../sections/home/Hero'
import { ImageExpand } from '../sections/home/ImageExpand'
import { IssuesTeaser } from '../sections/home/IssuesTeaser'
import { JoinSection } from '../sections/home/JoinSection'
import { LatestPress } from '../sections/home/LatestPress'
import { Legacy } from '../sections/home/Legacy'
import { Manifesto } from '../sections/home/Manifesto'
import { PillarsTemple } from '../sections/home/PillarsTemple'
import { QuoteBand } from '../sections/home/QuoteBand'
import { ValuesMarquee } from '../sections/home/ValuesMarquee'
import { Videos } from '../sections/home/Videos'

export function Home() {
  return (
    <>
      <Hero />
      <ValuesMarquee />
      <Manifesto />
      <ImageExpand />
      <Legacy />
      <FeaturedStatement />
      <IssuesTeaser />
      <PillarsTemple />
      <Videos />
      <QuoteBand />
      <LatestPress />
      <CountiesMap />
      <JoinSection id="volunteer" />
    </>
  )
}

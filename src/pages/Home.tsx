import { CountiesMap } from '../sections/home/CountiesMap'
import { Hero } from '../sections/home/Hero'
import { IssuesTeaser } from '../sections/home/IssuesTeaser'
import { JoinSection } from '../sections/home/JoinSection'
import { News } from '../sections/home/News'
import { PillarsList } from '../sections/home/PillarsList'
import { Record } from '../sections/home/Record'
import { Slogan } from '../sections/home/Slogan'
import { Videos } from '../sections/home/Videos'

export function Home() {
  return (
    <>
      <Hero />
      <Record />
      <Slogan />
      <IssuesTeaser />
      <PillarsList />
      <CountiesMap />
      <News />
      <Videos />
      <JoinSection id="volunteer" />
    </>
  )
}

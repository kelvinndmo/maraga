import { createContext, useContext } from 'react'

export const IntroContext = createContext(true)

/** False while the first-visit intro is on screen; entrance animations wait for it. */
export const useIntroDone = () => useContext(IntroContext)

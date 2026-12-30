import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToElement } from './scroll'

/**
 * Scrolls to the element named in the URL hash (e.g. /issues#debt) once the page
 * has rendered.
 */
export function useHashScroll({ offset = -80, delay = 60 } = {}) {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const id = setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) scrollToElement(el, offset)
    }, delay)
    return () => clearTimeout(id)
  }, [hash, delay, offset])
}

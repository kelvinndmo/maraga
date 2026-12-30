import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToElement } from './scroll'

/**
 * Scrolls to the element named in the URL hash (e.g. /issues#debt) once the page
 * transition has finished revealing the page.
 */
export function useHashScroll({ offset = -90, delay = 1000 } = {}) {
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

/** Small wrappers around native scrolling, so every caller behaves the same way. */

const behavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'instant' })
}

export function scrollToTopSmooth() {
  window.scrollTo({ top: 0, behavior: behavior() })
}

export function scrollToElement(el: HTMLElement, offset = -80) {
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: behavior() })
}

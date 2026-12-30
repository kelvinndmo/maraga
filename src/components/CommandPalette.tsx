import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, CornerDownLeft, FileText, Landmark, MapPin, Search, Sparkles, type LucideIcon } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { easeOutExpo } from '../lib/motion'
import { lockScroll } from '../lib/scroll'
import { kinds, onOpenSearch, search, type SearchItem, type SearchKind } from '../lib/search'

const icons: Record<SearchKind, LucideIcon> = {
  Pages: ArrowUpRight,
  Counties: MapPin,
  Issues: Sparkles,
  Pillars: Landmark,
  Statements: FileText,
}

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))

/** Site-wide search: ⌘K / Ctrl K or "/" opens it; arrows move, Enter opens, Esc closes. */
export function CommandPalette() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === '/' && !isTyping(e.target)) {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    const off = onOpenSearch(() => setOpen(true))
    return () => {
      window.removeEventListener('keydown', onKey)
      off()
    }
  }, [])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [open])

  return <AnimatePresence>{open && <Palette onClose={() => setOpen(false)} />}</AnimatePresence>
}

function Palette({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = useMemo(() => search(query), [query])
  const listRef = useRef<HTMLDivElement>(null)

  const choose = (item: SearchItem | undefined) => {
    if (!item) return
    onClose()
    if (item.href) window.open(item.href, '_blank', 'noopener')
    else if (item.to) navigate(item.to)
  }

  // Keep the highlighted result in view while moving with the keyboard.
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      choose(results[active])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    }
  }

  // Results arrive grouped by kind, so each item's position in the list is its keyboard index.
  const position = new Map(results.map((r, i) => [r.key, i]))
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-[10vh] sm:pt-[14vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button type="button" aria-label="Close search" onClick={onClose} className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-sm" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        initial={{ opacity: 0, y: -24, scale: 0.97, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -12, scale: 0.98, filter: 'blur(6px)' }}
        transition={{ duration: 0.4, ease: easeOutExpo }}
        className="relative w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-forest-950/95 text-white shadow-[0_50px_120px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-5">
          <Search className="size-5 shrink-0 text-leaf" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="Search counties, issues, pillars, statements…"
            className="h-16 w-full bg-transparent text-lg text-white outline-none placeholder:text-white/35"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `result-${results[active].key}` : undefined}
          />
          <kbd className="hidden rounded-md border border-white/15 px-1.5 py-0.5 text-[0.65rem] font-semibold text-white/50 sm:block">ESC</kbd>
        </div>

        <div ref={listRef} id="search-results" role="listbox" data-lenis-prevent className="max-h-[min(60vh,32rem)] overflow-y-auto p-2">
          {results.length === 0 && (
            <p className="px-4 py-10 text-center text-white/50">
              Nothing matches “{query}”. Try a county, a town or an issue like “debt”.
            </p>
          )}
          {kinds.map((kind) => {
            const group = results.filter((r) => r.kind === kind)
            if (!group.length) return null
            const Icon = icons[kind]
            return (
              <div key={kind} className="py-1">
                <p className="px-3 pt-2 pb-1.5 text-[0.65rem] font-semibold tracking-[0.18em] text-white/35 uppercase">
                  {!query && kind === 'Issues' ? 'Popular fixes' : kind}
                </p>
                {group.map((item) => {
                  const i = position.get(item.key) ?? 0
                  const on = i === active
                  return (
                    <button
                      key={item.key}
                      id={`result-${item.key}`}
                      type="button"
                      role="option"
                      aria-selected={on}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => choose(item)}
                      className="relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left"
                    >
                      {on && (
                        <motion.span
                          layoutId="search-active"
                          className="absolute inset-0 rounded-2xl bg-white/[0.08]"
                          transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                        />
                      )}
                      <span
                        className={`relative flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors ${on ? 'bg-leaf text-forest-950' : 'bg-white/5 text-leaf'}`}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="relative min-w-0 flex-1">
                        <span className="block truncate font-medium">{item.title}</span>
                        <span className="block truncate text-sm text-white/45">{item.subtitle}</span>
                      </span>
                      {on && (
                        <span className="relative flex items-center gap-1 text-xs text-white/40">
                          {item.href ? <ArrowUpRight className="size-3.5" /> : <CornerDownLeft className="size-3.5" />}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>

        <div className="hidden items-center gap-4 border-t border-white/10 px-5 py-3 text-xs text-white/40 sm:flex">
          <span>
            <kbd className="font-semibold text-white/60">↑ ↓</kbd> to move
          </span>
          <span>
            <kbd className="font-semibold text-white/60">↵</kbd> to open
          </span>
          <span>
            <kbd className="font-semibold text-white/60">esc</kbd> to close
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

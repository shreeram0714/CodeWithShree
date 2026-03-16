import { startTransition, useDeferredValue, useEffect, useMemo, useState } from 'react'
import Fuse from 'fuse.js'
import { Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { contentItems } from '../data/content'

const fuse = new Fuse(contentItems, {
  keys: ['title', 'description', 'tags', 'category', 'type'],
  threshold: 0.35,
  includeScore: true,
})

export default function SearchBar({
  autoFocus = false,
  initialQuery = '',
  onClose,
  placeholder = 'Search guides, cheat sheets, tools and roadmaps',
  showSuggestions = false,
  variant = 'inline',
}) {
  const navigate = useNavigate()
  const [query, setQuery] = useState(initialQuery)
  const deferredQuery = useDeferredValue(query)

  useEffect(() => {
    setQuery(initialQuery)
  }, [initialQuery])

  const results = useMemo(() => {
    if (!deferredQuery.trim()) {
      return []
    }

    return fuse.search(deferredQuery).map((result) => result.item).slice(0, 6)
  }, [deferredQuery])

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      return
    }

    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
    onClose?.()
  }

  function handleChange(event) {
    const value = event.target.value
    startTransition(() => {
      setQuery(value)
    })
  }

  return (
    <div className={variant === 'overlay' ? 'w-full max-w-3xl' : 'w-full'}>
      <form className="relative" onSubmit={handleSubmit}>
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
        <input
          autoFocus={autoFocus}
          className="w-full rounded-full border border-white/10 bg-white/5 px-14 py-4 text-base text-white outline-none ring-0 placeholder:text-slate-500 focus:border-brand/60 focus:bg-white/10"
          onChange={handleChange}
          placeholder={placeholder}
          type="search"
          value={query}
        />
        {onClose ? (
          <button
            aria-label="Close search"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </form>

      {showSuggestions && results.length > 0 ? (
        <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-[#0b1020]/95 shadow-2xl backdrop-blur-xl">
          {results.map((item) => (
            <button
              className="flex w-full items-start justify-between gap-4 border-b border-white/5 px-5 py-4 text-left transition hover:bg-white/5 last:border-b-0"
              key={item.id}
              onClick={() => {
                navigate(`/${item.category}/${item.slug}`)
                onClose?.()
              }}
              type="button"
            >
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-1 text-sm text-slate-400">{item.description}</p>
              </div>
              <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.24em] text-brand">
                {item.category}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

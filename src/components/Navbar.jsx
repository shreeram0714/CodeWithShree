import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Menu, PinIcon, Search, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { availableCategories } from '../data/categories'
import { getByCategory } from '../data/content'
import SearchBar from './SearchBar'

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsSearchOpen(false)
        setIsMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060b14]/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
          <Link className="font-display text-xl font-bold tracking-tight text-white md:text-2xl" to="/">
            <span className="text-brand">&lt;</span>CodeWithShree<span className="text-brand">/&gt;</span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            <NavLink className="nav-link" to="/">Home</NavLink>
            {availableCategories.map((category) => {
              const items = getByCategory(category.id).slice(0, 5)

              return (
                <div className="group relative" key={category.id}>
                  <NavLink className="nav-link" to={`/${category.id}`}>
                    {category.label}
                  </NavLink>
                  <div className="pointer-events-none absolute left-0 top-full hidden min-w-[320px] pt-4 group-hover:block">
                    <div className="pointer-events-auto rounded-3xl border border-white/10 bg-[#0b1020]/95 p-4 shadow-2xl backdrop-blur-2xl">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                        {category.label}
                      </p>
                      <div className="space-y-2">
                        {items.map((item) => (
                          <Link
                            className="block rounded-2xl px-3 py-2 transition hover:bg-white/5"
                            key={item.id}
                            to={`/${item.category}/${item.slug}`}
                          >
                            <p className="text-sm font-semibold text-white">{item.title}</p>
                            <p className="mt-1 text-xs text-slate-400">{item.description}</p>
                          </Link>
                        ))}
                        <Link className="block px-3 pt-2 text-sm font-semibold text-brand" to={`/${category.id}`}>
                          View all {category.label} →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
            <NavLink className="nav-link" to="/resources">Resources</NavLink>
            <NavLink className="nav-link" to="/pinterest">Pinterest</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <button
              aria-label="Open search"
              className="rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-brand/40 hover:text-white"
              onClick={() => setIsSearchOpen(true)}
              type="button"
            >
              <Search className="h-4 w-4" />
            </button>
            <a
              className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-brand/40 lg:inline-flex"
              href="https://pinterest.com/codewithshree"
              rel="noreferrer"
              target="_blank"
            >
              <PinIcon className="mr-2 h-4 w-4" /> Pinterest
            </a>
            <button
              aria-label="Open mobile menu"
              className="rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-brand/40 hover:text-white lg:hidden"
              onClick={() => setIsMobileOpen((current) => !current)}
              type="button"
            >
              {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileOpen ? (
            <div
              className="overflow-hidden border-t border-white/10 bg-[#060b14]/95 px-4 py-4 lg:hidden md:px-8"
            >
              <div className="space-y-2">
                <NavLink className="mobile-nav-link" onClick={() => setIsMobileOpen(false)} to="/">
                  Home
                </NavLink>
                {availableCategories.map((category) => (
                  <NavLink
                    className="mobile-nav-link"
                    key={category.id}
                    onClick={() => setIsMobileOpen(false)}
                    to={`/${category.id}`}
                  >
                    {category.label}
                  </NavLink>
                ))}
                <NavLink className="mobile-nav-link" onClick={() => setIsMobileOpen(false)} to="/resources">
                  Resources
                </NavLink>
                <NavLink className="mobile-nav-link" onClick={() => setIsMobileOpen(false)} to="/pinterest">
                  Pinterest
                </NavLink>
              </div>
            </div>
          ) : null}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {isSearchOpen ? (
          <div
            className="fixed inset-0 z-[70] bg-[#020617]/90 px-4 py-16 backdrop-blur-xl md:px-8"
            onClick={() => setIsSearchOpen(false)}
          >
            <div className="mx-auto max-w-4xl" onClick={(event) => event.stopPropagation()}>
              <SearchBar autoFocus onClose={() => setIsSearchOpen(false)} showSuggestions variant="overlay" />
            </div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

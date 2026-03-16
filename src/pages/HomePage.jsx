import { useMemo, useState } from 'react'
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import CategoryPill from '../components/CategoryPill'
import ContentCard from '../components/ContentCard'
import NewsletterSignup from '../components/NewsletterSignup'
import PinCard from '../components/PinCard'
import SearchBar from '../components/SearchBar'
import SEOHead from '../components/SEOHead'
import ToolCard from '../components/ToolCard'
import { categories } from '../data/categories'
import { contentItems, getByType, getFeatured, sortByNewest } from '../data/content'
import { pins } from '../data/pins'
import { affiliateTools } from '../data/tools'

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [visibleItems, setVisibleItems] = useState(6)

  const featuredItems = useMemo(() => {
    const items = getFeatured()
    return activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const cheatSheets = useMemo(() => getByType('cheatsheet'), [])
  const latestItems = useMemo(() => sortByNewest(contentItems), [])
  const roadmaps = useMemo(() => getByType('roadmap'), [])

  return (
    <>
      <SEOHead
        title="Learn Web Development Faster"
        description="Developer cheat sheets, roadmaps and guides to help you grow faster with Pinterest-friendly learning content."
        url="/"
      />
      <div className="pb-20">
        <section className="relative overflow-hidden px-4 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
          <div className="mx-auto max-w-6xl rounded-[40px] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(0,180,216,0.18),transparent_28%),linear-gradient(135deg,rgba(17,17,24,0.92),rgba(8,16,30,0.88))] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-14">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-2 text-sm text-brand">
                <Sparkles className="h-4 w-4" /> Pinterest-linked developer education platform
              </div>
              <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-white md:text-6xl">
                Learn Web Development Faster
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Developer cheat sheets, roadmaps and guides to help you grow faster.
              </p>
              <div className="mt-8 max-w-3xl">
                <SearchBar showSuggestions initialQuery="" />
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <a className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-slate-950 transition hover:bg-brandDark" href="#featured-guides">
                  Explore Guides <ArrowRight className="h-4 w-4" />
                </a>
                <Link className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 font-semibold text-white transition hover:border-brand/40 hover:bg-white/5" to="/pinterest">
                  View on Pinterest <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button
              className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === 'all' ? 'border-transparent bg-brand text-slate-950' : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand/40'}`}
              onClick={() => setActiveCategory('all')}
              type="button"
            >
              All
            </button>
            {categories.map((category) => (
              <CategoryPill
                active={activeCategory === category.id}
                category={category}
                key={category.id}
                onClick={setActiveCategory}
              />
            ))}
          </div>
        </section>

        <section className="mx-auto mt-12 max-w-6xl px-4 md:px-8" id="featured-guides">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Featured guides</p>
              <h2 className="mt-3 text-3xl font-bold text-white">High-value learning content for developers</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredItems.map((item) => (
              <ContentCard item={item} key={item.id} />
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">From our Pinterest</p>
              <h2 className="mt-3 text-3xl font-bold text-white">Save these on Pinterest</h2>
              <p className="mt-2 text-slate-400">Follow @codewithshree for daily dev tips and visual learning guides.</p>
            </div>
            <a className="hidden text-sm font-semibold text-brand md:inline-flex" href="https://pinterest.com/codewithshree" rel="noreferrer" target="_blank">
              Follow on Pinterest →
            </a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {pins.slice(0, 4).map((pin) => (
              <PinCard key={pin.id} pin={pin} />
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4 md:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Cheat sheets</p>
            <h2 className="mt-3 text-3xl font-bold text-white">Popular cheat sheets</h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {cheatSheets.map((item) => (
              <ContentCard item={item} key={item.id} />
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Latest articles</p>
              <h2 className="mt-3 text-3xl font-bold text-white">Fresh tutorials and guides</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {latestItems.slice(0, visibleItems).map((item) => (
              <ContentCard item={item} key={item.id} />
            ))}
          </div>
          {visibleItems < latestItems.length ? (
            <div className="mt-8 text-center">
              <button
                className="rounded-full border border-white/10 px-6 py-3 font-semibold text-white transition hover:border-brand/40 hover:bg-white/5"
                onClick={() => setVisibleItems((current) => current + 3)}
                type="button"
              >
                Load More
              </button>
            </div>
          ) : null}
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4 md:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Roadmaps</p>
            <h2 className="mt-3 text-3xl font-bold text-white">Big-picture learning paths</h2>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {roadmaps.map((item) => (
              <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-brand/10 to-white/5 p-7 shadow-[0_20px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl" key={item.id}>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-brand">
                  {item.category}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 max-w-2xl text-slate-300">{item.description}</p>
                <Link className="mt-6 inline-flex items-center gap-2 font-semibold text-brand" to={`/${item.category}/${item.slug}`}>
                  View roadmap <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4 md:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Developer tools</p>
            <h2 className="mt-3 text-3xl font-bold text-white">Recommended tools and affiliate picks</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            {affiliateTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">Some links may become affiliate links as the platform grows.</p>
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4 md:px-8">
          <NewsletterSignup />
        </section>
      </div>
    </>
  )
}

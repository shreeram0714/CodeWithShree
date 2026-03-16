import { useMemo, useState } from 'react'
import NewsletterSignup from '../components/NewsletterSignup'
import PinCard from '../components/PinCard'
import SEOHead from '../components/SEOHead'
import { availableCategories } from '../data/categories'
import { pinStats, pins } from '../data/pins'

export default function PinterestHubPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredPins = useMemo(() => {
    if (activeCategory === 'all') {
      return pins
    }
    return pins.filter((pin) => pin.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <SEOHead
        title="All Our Pinterest Content"
        description="Save these guides and roadmaps to your boards. Browse every Pinterest-ready asset from CodeWithShree."
        url="/pinterest"
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
          <h1 className="font-display text-4xl font-bold text-white">All Our Pinterest Content</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            Save these guides and roadmaps to your boards, then come back when you are ready to learn deeper.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Pins</p>
              <p className="mt-2 text-3xl font-bold text-white">{pinStats.pins}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Saves</p>
              <p className="mt-2 text-3xl font-bold text-white">{pinStats.saves}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Followers</p>
              <p className="mt-2 text-3xl font-bold text-white">{pinStats.followers}</p>
            </div>
          </div>
          <a className="mt-6 inline-flex text-sm font-semibold text-brand" href="https://pinterest.com/codewithshree" rel="noreferrer" target="_blank">
            Follow @codewithshree on Pinterest →
          </a>
        </section>

        <section className="mt-10">
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === 'all' ? 'border-transparent bg-brand text-slate-950' : 'border-white/10 bg-white/5 text-slate-200'}`}
              onClick={() => setActiveCategory('all')}
              type="button"
            >
              All
            </button>
            {availableCategories.map((category) => (
              <button
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === category.id ? 'border-transparent bg-brand text-slate-950' : 'border-white/10 bg-white/5 text-slate-200'}`}
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                type="button"
              >
                {category.label}
              </button>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {filteredPins.map((pin) => (
              <PinCard key={pin.id} pin={pin} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <NewsletterSignup compact title="Get new pin-worthy guides every week" />
        </section>
      </div>
    </>
  )
}

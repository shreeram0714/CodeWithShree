import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import CategoryPill from '../components/CategoryPill'
import ComingSoonBadge from '../components/ComingSoonBadge'
import ContentCard from '../components/ContentCard'
import NewsletterSignup from '../components/NewsletterSignup'
import PinCard from '../components/PinCard'
import SEOHead from '../components/SEOHead'
import { availableCategories, getCategoryById } from '../data/categories'
import { getByCategory } from '../data/content'
import { pins } from '../data/pins'

const filters = ['all', 'roadmap', 'guide', 'cheatsheet', 'tools']

export default function CategoryPage() {
  const { category: categoryId } = useParams()
  const [activeFilter, setActiveFilter] = useState('all')
  const category = getCategoryById(categoryId)

  const items = useMemo(() => {
    const collection = getByCategory(categoryId)
    if (activeFilter === 'all') {
      return collection
    }
    return collection.filter((item) => item.type === activeFilter)
  }, [activeFilter, categoryId])

  const categoryPins = useMemo(() => pins.filter((pin) => pin.category === categoryId), [categoryId])
  const relatedCategories = useMemo(
    () => availableCategories.filter((entry) => entry.id !== categoryId).slice(0, 4),
    [categoryId],
  )

  if (!category) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 md:px-8">
        <h1 className="font-display text-4xl font-bold text-white">Category not found</h1>
      </div>
    )
  }

  if (category.comingSoon) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 md:px-8">
        <SEOHead
          description={`${category.label} content is coming soon on CodeWithShree.`}
          title={`${category.label} Coming Soon`}
          url={`/${category.id}`}
        />
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: category.label }]} />
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{category.icon}</span>
            <div>
              <h1 className="font-display text-4xl font-bold text-white">{category.label}</h1>
              <p className="mt-2 text-slate-400">{category.description}</p>
            </div>
            <div className="ml-auto">
              <ComingSoonBadge />
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-slate-300">
            This category is part of the CodeWithShree growth plan. Subscribe and you will be ready when the first guides and pins go live.
          </p>
          <div className="mt-8">
            <NewsletterSignup compact title={`Notify me when ${category.label} launches`} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <SEOHead
        description={category.description}
        title={`${category.label} Guides`}
        url={`/${category.id}`}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: category.label }]} />

        <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="font-display text-4xl font-bold text-white">{category.label}</h1>
              <p className="mt-2 max-w-2xl text-slate-400">{category.description}</p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                className={`rounded-full border px-4 py-2 text-sm font-semibold capitalize transition ${activeFilter === filter ? 'border-transparent bg-brand text-slate-950' : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand/40'}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <ContentCard item={item} key={item.id} showCategory={false} />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">Pinterest picks for {category.label}</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {categoryPins.map((pin) => (
              <PinCard key={pin.id} pin={pin} />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">Related categories</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {relatedCategories.map((entry) => (
              <Link key={entry.id} to={`/${entry.id}`}>
                <CategoryPill category={entry} />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

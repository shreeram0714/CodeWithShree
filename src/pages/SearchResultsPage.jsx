import { useMemo } from 'react'
import Fuse from 'fuse.js'
import { useSearchParams } from 'react-router-dom'
import ContentCard from '../components/ContentCard'
import SearchBar from '../components/SearchBar'
import SEOHead from '../components/SEOHead'
import { contentItems } from '../data/content'

const fuse = new Fuse(contentItems, {
  keys: ['title', 'description', 'tags', 'category', 'type'],
  threshold: 0.35,
})

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const results = useMemo(() => {
    if (!query.trim()) {
      return []
    }
    return fuse.search(query).map((result) => result.item)
  }, [query])

  return (
    <>
      <SEOHead
        title={query ? `Search results for ${query}` : 'Search'}
        description="Search developer guides, roadmaps, cheat sheets, and tools on CodeWithShree."
        url={query ? `/search?q=${encodeURIComponent(query)}` : '/search'}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
          <h1 className="font-display text-4xl font-bold text-white">Search the library</h1>
          <p className="mt-3 text-slate-400">Search by topic, framework, tag, or content type.</p>
          <div className="mt-6 max-w-3xl">
            <SearchBar initialQuery={query} />
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-white">
            {query ? `${results.length} result${results.length === 1 ? '' : 's'} for “${query}”` : 'Start with a search query'}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.map((item) => (
              <ContentCard item={item} key={item.id} />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

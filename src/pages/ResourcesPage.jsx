import NewsletterSignup from '../components/NewsletterSignup'
import SEOHead from '../components/SEOHead'
import ToolCard from '../components/ToolCard'
import { availableCategories } from '../data/categories'
import { affiliateTools } from '../data/tools'

export default function ResourcesPage() {
  return (
    <>
      <SEOHead
        title="Developer Resources"
        description="Curated developer tools, affiliate picks, and category hubs for modern frontend learning."
        url="/resources"
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
          <h1 className="font-display text-4xl font-bold text-white">Developer Resources</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            Explore the recommended stack behind CodeWithShree, plus category hubs built for Pinterest traffic, SEO growth, and developer learning.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-white">Recommended tools</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            {affiliateTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">Disclosure: some outbound links are monetization-ready affiliate placements.</p>
        </section>

        <section className="mt-12 rounded-[32px] border border-dashed border-white/10 bg-black/20 p-8 text-center text-slate-400">
          [Advertisement Space]
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-white">Explore categories</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {availableCategories.map((category) => (
              <a className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-brand/40 hover:bg-white/10" href={`/${category.id}`} key={category.id}>
                <div className="text-3xl">{category.icon}</div>
                <h3 className="mt-4 text-xl font-semibold text-white">{category.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{category.description}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <NewsletterSignup />
        </section>
      </div>
    </>
  )
}

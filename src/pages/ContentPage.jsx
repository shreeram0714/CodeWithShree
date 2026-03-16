import { Download, PinIcon } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import ContentCard from '../components/ContentCard'
import NewsletterSignup from '../components/NewsletterSignup'
import SEOHead from '../components/SEOHead'
import ToolCard from '../components/ToolCard'
import { getCategoryById } from '../data/categories'
import { getBySlug, getRelatedContent } from '../data/content'
import { affiliateTools } from '../data/tools'

export default function ContentPage() {
  const { category, slug } = useParams()
  const item = getBySlug(category, slug)
  const categoryConfig = getCategoryById(category)

  if (!item) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 md:px-8">
        <h1 className="font-display text-4xl font-bold text-white">Content not found</h1>
      </div>
    )
  }

  const toc = item.sections.map((section) => ({ id: section.id, label: `${section.number}. ${section.heading}` }))
  const related = getRelatedContent(item)
  const toolsUsed = affiliateTools.filter((tool) => item.toolsUsed?.includes(tool.id))

  return (
    <>
      <SEOHead
        description={item.description}
        image={item.pinImage}
        title={item.title}
        type="article"
        url={`/${item.category}/${item.slug}`}
      />
      <article className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: categoryConfig?.label || category, href: `/${category}` },
            { label: item.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <header className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                <span className="rounded-full bg-brand/10 px-3 py-1 font-semibold uppercase tracking-[0.24em] text-brand">
                  {categoryConfig?.label || category}
                </span>
                <span>{item.readingTime}</span>
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span>{item.date}</span>
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white md:text-5xl">
                {item.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{item.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-[#e60023] px-5 py-3 font-semibold text-white transition hover:opacity-90"
                  href={item.pinterestUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <PinIcon className="h-4 w-4" /> Save on Pinterest
                </a>
                <button
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 font-semibold text-white transition hover:border-brand/40 hover:bg-white/5"
                  type="button"
                >
                  <Download className="h-4 w-4" /> Download Cheatsheet
                </button>
              </div>
            </header>

            <section className="mt-10 rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
              <h2 className="text-2xl font-bold text-white">Introduction</h2>
              <p className="mt-4 leading-8 text-slate-300">{item.content}</p>
            </section>

            <section className="mt-10 space-y-8">
              {item.sections.map((section) => (
                <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10" id={section.id} key={section.id}>
                  <h2 className="text-2xl font-bold text-white">{section.number}. {section.heading}</h2>
                  <p className="mt-4 leading-8 text-slate-300">{section.explanation}</p>
                  <div className="mt-6 overflow-hidden rounded-3xl border border-brand/10 bg-[#071120]">
                    <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3 text-xs uppercase tracking-[0.24em] text-slate-500">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span className="ml-3">Example</span>
                    </div>
                    <pre className="overflow-x-auto p-5 text-sm leading-7 text-slate-200"><code>{section.code}</code></pre>
                  </div>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                      <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-brand">Developer tip</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{section.tip}</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                      <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-brand">Practical use case</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{section.useCase}</p>
                    </div>
                  </div>
                </section>
              ))}
            </section>

            <section className="mt-10 rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
              <h2 className="text-2xl font-bold text-white">Conclusion</h2>
              <p className="mt-4 leading-8 text-slate-300">
                The fastest way to retain this material is to apply one concept immediately in a small project, then save the visual version of this guide on Pinterest for later review.
              </p>
            </section>

            <div className="mt-10 rounded-[32px] border border-dashed border-white/10 bg-black/20 p-8 text-center text-slate-400">
              [Advertisement Space]
            </div>

            <section className="mt-10">
              <h2 className="text-3xl font-bold text-white">Related articles</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {related.map((entry) => (
                  <ContentCard item={entry} key={entry.id} showCategory={false} />
                ))}
              </div>
            </section>

            <section className="mt-10">
              <NewsletterSignup compact title="Get the next guide before it goes viral on Pinterest" />
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h2 className="text-lg font-bold text-white">Table of Contents</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                {toc.map((entry) => (
                  <li key={entry.id}>
                    <a className="transition hover:text-brand" href={`#${entry.id}`}>
                      {entry.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h2 className="text-lg font-bold text-white">Tools used in this guide</h2>
              <div className="mt-4 space-y-4">
                {toolsUsed.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h2 className="text-lg font-bold text-white">Related navigation</h2>
              <div className="mt-4 space-y-3 text-sm">
                <Link className="block text-brand" to={`/${item.category}`}>See all {categoryConfig?.label || category}</Link>
                <Link className="block text-brand" to="/resources">Browse developer resources</Link>
                <Link className="block text-brand" to="/pinterest">Open Pinterest hub</Link>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  )
}

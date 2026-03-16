import { useParams } from 'react-router-dom'
import { articles } from '../data/articles'
import React from 'react'

function simpleMarkdown(md) {
  // very naive converter for headers and code fences
  let html = md
    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>')
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-semibold mt-6 mb-3">$1</h2>')
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold mt-5 mb-2">$1</h3>')
    .replace(/```([\s\S]*?)```/gim, '<pre class="bg-black bg-opacity-30 p-4 rounded my-4 overflow-x-auto"><code>$1</code></pre>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/gim, '<em>$1</em>')
    .replace(/\n\n/gim, '<p class="mb-4">')
  return html
}

export default function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)

  React.useEffect(() => {
    if (article) {
      document.title = `${article.title} | CodeWithShree`
      if (article.metaDescription) {
        let desc = document.querySelector('meta[name="description"]')
        if (!desc) {
          desc = document.createElement('meta')
          desc.name = 'description'
          document.head.appendChild(desc)
        }
        desc.content = article.metaDescription
      }
    }
  }, [article])

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-white">
        <h2 className="text-2xl font-bold">Article not found</h2>
      </div>
    )
  }

  // pick three related articles from same category
  const related = articles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 3)

  const recommendedTools = [
    { name: 'VS Code', link: 'https://code.visualstudio.com/' },
    { name: 'GitHub Copilot', link: 'https://github.com/features/copilot' },
    { name: 'ChatGPT', link: 'https://chat.openai.com/' },
  ]

  return (
    <article className="max-w-4xl mx-auto px-4 py-16 prose prose-invert text-white">
      <header>
        {article.category && (
          <div className="text-sm uppercase tracking-wide text-accent mb-2">
            {article.category}
          </div>
        )}
        <h1 className="text-4xl font-bold mb-6">{article.title}</h1>
      </header>

      <div
        className="leading-relaxed"
        dangerouslySetInnerHTML={{ __html: simpleMarkdown(article.content) }}
      />

      {/* Advertisement placeholder */}
      <div className="my-12 p-6 bg-black bg-opacity-30 text-center">
        [Advertisement Space]
      </div>

      {/* Related guides section */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-4">Related Developer Guides</h2>
          <ul className="list-disc list-inside space-y-1">
            {related.map((r) => (
              <li key={r.slug}>
                <a
                  href={`/article/${r.slug}`}
                  className="text-accent hover:underline"
                >
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Recommended Tools section */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-4">Recommended Tools for Developers</h2>
        <ul className="list-disc list-inside space-y-1">
          {recommendedTools.map((t) => (
            <li key={t.name}>
              <a href={t.link} className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                {t.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

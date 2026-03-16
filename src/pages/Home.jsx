import React from 'react'
import Hero from '../components/Hero'
import ArticleCard from '../components/ArticleCard'
import ResourceCard from '../components/ResourceCard'
import Newsletter from '../components/Newsletter'
import { articles } from '../data/articles'

const featuredGuides = [
  { title: 'JavaScript Interview Questions', slug: 'js-interview-questions' },
  { title: 'JavaScript Array Methods', slug: 'js-array-methods' },
  { title: 'React Hooks Guide', slug: 'react-hooks-guide' },
  { title: 'CSS Tricks for Developers', slug: 'css-tricks' },
  { title: 'VS Code Shortcuts', slug: 'vscode-shortcuts' },
]

const resources = [
  {
    title: 'Best VS Code Extensions',
    description: 'Boost productivity with these powerful extensions.',
    link: '/resources',
  },
  {
    title: 'Chrome Extensions for Developers',
    description: 'Must-have browser tools for web developers.',
    link: '/resources',
  },
  {
    title: 'Useful APIs for Developers',
    description: 'Public APIs every developer should explore.',
    link: '/resources',
  },
  {
    title: 'GitHub Tips',
    description: 'Work smarter and collaborate efficiently using GitHub.',
    link: '/resources',
  },
]

const cheatSheets = [
  { title: 'JavaScript Array Methods', slug: 'js-array-methods' },
  { title: 'React Hooks Cheat Sheet', slug: 'react-hooks-guide' },
  { title: 'CSS Tricks Cheat Sheet', slug: 'css-tricks' },
  { title: 'VS Code Shortcuts', slug: 'vscode-shortcuts' },
  { title: 'JavaScript Interview Questions', slug: 'js-interview-questions' },
]

const toolRecommendations = [
  {
    name: 'VS Code',
    description: 'A powerful code editor with extensive extensions.',
    link: 'https://code.visualstudio.com/',
  },
  {
    name: 'GitHub Copilot',
    description: 'AI pair programmer that helps you write code.',
    link: 'https://github.com/features/copilot',
  },
  { name: 'ChatGPT', description: 'AI assistant for developers.', link: 'https://chat.openai.com/' },
  { name: 'Vercel', description: 'Deploy frontend apps with ease.', link: 'https://vercel.com/' },
  { name: 'Hostinger', description: 'Affordable hosting for projects.', link: 'https://www.hostinger.com/' },
]

export default function Home() {
  React.useEffect(() => {
    document.title = 'CodeWithShree | Learn Web Development Faster'
    let desc = document.querySelector('meta[name="description"]')
    if (!desc) {
      desc = document.createElement('meta')
      desc.name = 'description'
      document.head.appendChild(desc)
    }
    desc.content = 'Developer cheat sheets, coding interview preparation, and web development tips to help programmers learn faster at CodeWithShree.'
  }, [])

  return (
    <div className="space-y-16">
      <Hero subtitle="Developer cheat sheets, coding interview preparation, and practical web development tips to help programmers learn faster." />

      {/* Featured guides */}
      <section id="guides" className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-6">Featured Guides</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredGuides.map((g) => (
            <ArticleCard
              key={g.slug}
              title={g.title}
              link={`/article/${g.slug}`}
              category={articles.find((a) => a.slug === g.slug)?.category}
            />
          ))}
        </div>
      </section>

      {/* Popular Cheat Sheets */}
      <section id="cheatsheets" className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-6">Popular Developer Cheat Sheets</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cheatSheets.map((c) => (
            <ArticleCard
              key={c.slug}
              title={c.title}
              link={`/article/${c.slug}`}
              category={articles.find((a) => a.slug === c.slug)?.category}
            />
          ))}
        </div>
      </section>

      {/* Latest articles */}
      <section id="latest" className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-6">Latest Articles</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard
              key={a.slug}
              title={a.title}
              description={a.description}
              link={`/article/${a.slug}`}
              category={a.category}
            />
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-6">Developer Resources</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {resources.map((r, idx) => (
            <ResourceCard
              key={idx}
              title={r.title}
              description={r.description}
              link={r.link}
            />
          ))}
        </div>
      </section>

      {/* Recommended Tools */}
      <section id="tools" className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-6">Recommended Developer Tools</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {toolRecommendations.map((t) => (
            <ResourceCard key={t.name} title={t.name} description={t.description} link={t.link} />
          ))}
        </div>
      </section>

      {/* ad placeholder */}
      <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-400">
        {/* Insert ad script or affiliate banner here */}
        <span className="italic">[Ad space]</span>
      </div>

      <Newsletter />
    </div>
  )
}

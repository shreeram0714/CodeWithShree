import { Github, PinIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { availableCategories } from '../data/categories'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050912] py-14 text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-4 md:px-8">
        <div>
          <Link className="font-display text-2xl font-bold text-white" to="/">
            <span className="text-brand">&lt;</span>CodeWithShree<span className="text-brand">/&gt;</span>
          </Link>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Developer cheat sheets, roadmaps and guides built for repeat learning, SEO growth, and Pinterest discovery.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a className="rounded-full border border-white/10 p-2 transition hover:border-brand/40 hover:text-white" href="https://pinterest.com/codewithshree" rel="noreferrer" target="_blank">
              <PinIcon className="h-4 w-4" />
            </a>
            <a className="rounded-full border border-white/10 p-2 transition hover:border-brand/40 hover:text-white" href="https://github.com" rel="noreferrer" target="_blank">
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">Content</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {availableCategories.map((category) => (
              <li key={category.id}>
                <Link className="transition hover:text-brand" to={`/${category.id}`}>
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">Platform</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="transition hover:text-brand" to="/resources">Resources</Link></li>
            <li><Link className="transition hover:text-brand" to="/pinterest">Pinterest Hub</Link></li>
            <li><Link className="transition hover:text-brand" to="/search">Search</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">Monetization Ready</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-400">
            <li>Affiliate tools directory</li>
            <li>Pinterest traffic landing pages</li>
            <li>Ad banner placeholders</li>
            <li>Newsletter capture flows</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs text-slate-500 md:px-8">
        © {new Date().getFullYear()} CodeWithShree. All rights reserved.
      </div>
    </footer>
  )
}

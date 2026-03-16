import { ArrowRight, PinIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ContentCard({ item, showCategory = true }) {
  return (
    <Link to={`/${item.category}/${item.slug}`}>
      <article className="group h-full rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_16px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          {showCategory ? (
            <span className="rounded-full bg-brand/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              {item.category}
            </span>
          ) : null}
          <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
            {item.type}
          </span>
        </div>
        <h3 className="mt-4 font-display text-xl font-bold leading-tight text-white transition group-hover:text-brand">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
        <div className="mt-5 flex items-center gap-3 text-sm text-slate-500">
          <span>{item.readingTime}</span>
          <span className="h-1 w-1 rounded-full bg-slate-600" />
          <span>{item.date}</span>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
            Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
          {item.pinterestUrl ? (
            <span className="ml-auto inline-flex items-center gap-1 text-xs text-slate-500">
              <PinIcon className="h-3.5 w-3.5" /> Save on Pinterest
            </span>
          ) : null}
        </div>
      </article>
    </Link>
  )
}

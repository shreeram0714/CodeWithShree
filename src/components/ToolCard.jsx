import { ExternalLink } from 'lucide-react'

export default function ToolCard({ tool }) {
  return (
    <a
      className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-brand/40"
      href={tool.url}
      rel="noreferrer"
      target="_blank"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-3xl">{tool.icon}</span>
        <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
          {tool.badge}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white">{tool.name}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{tool.description}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-slate-500">{tool.category}</span>
        <span className="inline-flex items-center gap-2 font-semibold text-brand">
          Open <ExternalLink className="h-4 w-4" />
        </span>
      </div>
      {tool.affiliate ? <p className="mt-4 text-xs text-amber-300">Affiliate link</p> : null}
    </a>
  )
}

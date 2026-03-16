import { Lock } from 'lucide-react'
import ComingSoonBadge from './ComingSoonBadge'

export default function CategoryPill({ category, active = false, onClick }) {
  const baseClassName = active
    ? 'border-transparent bg-brand text-slate-950 shadow-[0_0_24px_rgba(0,180,216,0.25)]'
    : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand/40 hover:bg-white/10'

  if (category.comingSoon) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-500 opacity-70">
        <span>{category.icon}</span>
        <span>{category.label}</span>
        <Lock className="h-4 w-4" />
        <ComingSoonBadge compact />
      </div>
    )
  }

  return (
    <button
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${baseClassName}`}
      onClick={() => onClick?.(category.id)}
      type="button"
    >
      <span>{category.icon}</span>
      <span>{category.label}</span>
    </button>
  )
}

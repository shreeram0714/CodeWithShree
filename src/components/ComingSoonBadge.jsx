export default function ComingSoonBadge({ compact = false }) {
  return (
    <span
      className={compact ? 'inline-flex rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-black' : 'inline-flex rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-black'}
    >
      Soon
    </span>
  )
}

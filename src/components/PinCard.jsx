import { ExternalLink, PinIcon } from 'lucide-react'

export default function PinCard({ pin }) {
  return (
    <a
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-card transition duration-300 hover:scale-[1.02]"
      href={pin.pinterestUrl}
      rel="noreferrer"
      target="_blank"
    >
      <img alt={pin.title} className="aspect-[2/3] w-full object-cover" src={pin.image} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.24em] text-brand">
          {pin.category}
        </span>
        <h3 className="mt-3 line-clamp-2 text-base font-semibold text-white">{pin.title}</h3>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#e60023] px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
          <PinIcon className="h-3.5 w-3.5" />
          Save this Pin
          <ExternalLink className="h-3.5 w-3.5" />
        </div>
      </div>
    </a>
  )
}

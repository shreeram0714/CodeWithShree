import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link className="transition hover:text-brand" to={item.href}>
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-slate-100' : ''}>{item.label}</span>
              )}
              {!isLast ? <ChevronRight className="h-4 w-4" /> : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

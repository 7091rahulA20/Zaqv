import { ArrowRight } from 'lucide-react'
import ToolGrid from './ToolGrid.jsx'

export default function CategorySection({ category, tools, onViewAll }) {
  return (
    <section className="mb-14 last:mb-0">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-violet-600">{category}</p>
          <h2 className="text-xl font-semibold tracking-[-0.035em] text-ink sm:text-2xl">{category} tools</h2>
        </div>
        <button onClick={() => onViewAll(category)} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-brand">
          View all <ArrowRight size={15} />
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ToolGrid tools={tools} />
      </div>
    </section>
  )
}

import { SearchX } from 'lucide-react'
import ToolCard from './ToolCard.jsx'

export default function ToolGrid({ tools }) {
  if (!tools.length) {
    return (
      <div className="col-span-full flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 text-center">
        <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500"><SearchX size={21} /></span>
        <h3 className="font-semibold text-ink">No tools found</h3>
        <p className="mt-1 text-sm text-slate-500">Try another search or choose a different category.</p>
      </div>
    )
  }

  return tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)
}

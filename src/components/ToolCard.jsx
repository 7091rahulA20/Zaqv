import { ArrowUpRight } from 'lucide-react'

export default function ToolCard({ tool }) {
  const Icon = tool.icon

  return (
    <a
      href={tool.link}
      target="_blank"
      rel="noreferrer"
      className="tool-card group relative flex min-h-[218px] flex-col rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-[0_2px_8px_rgba(20,30,55,0.025)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-soft sm:p-6"
      aria-label={`Open ${tool.name} in a new tab`}
    >
      <div className="flex items-start justify-between">
        <span className={`icon-tile tone-${tool.tone || 'violet'}`}>
          <Icon size={21} strokeWidth={1.9} />
        </span>
        <div className="flex items-center gap-2">
          {tool.badge && <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-violet-700">{tool.badge}</span>}
          <ArrowUpRight className="text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" size={18} />
        </div>
      </div>
      <div className="mt-5">
        <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-ink">{tool.name}</h3>
        <p className="mt-2 text-[13px] leading-[1.65] text-slate-500">{tool.description}</p>
      </div>
      <div className="mt-auto pt-5">
        <span className="text-[11px] font-semibold text-slate-400 transition group-hover:text-violet-600">{tool.category}</span>
      </div>
    </a>
  )
}

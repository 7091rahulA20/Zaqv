import { ArrowUpRight, Heart } from 'lucide-react'

export default function Footer({ toolCount }) {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-xs font-bold text-white">RS</span>
          <div>
            <p className="text-sm font-bold tracking-[-0.02em] text-ink">RSAGENCY tools</p>
            <p className="mt-0.5 text-xs text-slate-400">A little more focus. A lot more flow.</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-xs text-slate-400 sm:items-end">
          <span>{toolCount} useful tools, one simple hub</span>
          <span className="inline-flex items-center gap-1">Made for your everyday <Heart size={12} className="fill-rose-400 text-rose-400" /></span>
        </div>
        <a href="https://rsagency.com/" target="_blank" rel="noreferrer" className="hidden items-center gap-1 text-sm font-semibold text-slate-500 transition hover:text-brand sm:inline-flex">
          RSAGENCY <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  )
}

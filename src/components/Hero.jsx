import { ArrowDown, Search, Sparkles } from 'lucide-react'

export default function Hero({ query, onSearch, onExplore }) {
  return (
    <section className="hero-wash relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full bg-violet-200/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-20 h-[400px] w-[400px] rounded-full bg-blue-100/50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-[72px] text-center sm:px-8 sm:pb-24 sm:pt-24">
        <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/70 px-3.5 py-2 text-xs font-semibold tracking-wide text-violet-700 shadow-sm">
          <Sparkles size={14} />
          YOUR EVERYDAY CREATION HUB
        </div>
        <h1 className="mx-auto max-w-4xl text-[42px] font-semibold leading-[1.08] tracking-[-0.055em] text-ink sm:text-6xl lg:text-[70px]">
          YOUR EVERYDAY TOOLS, ALL IN ONE PLACE
          <span className="gradient-text"> Make room for better creations.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          Everything you need to create professional resumes, PVC ID cards, passport-size photos and stunning designs — thoughtfully collected in one simple hub.
        </p>
        <div className="search-shell mx-auto mt-9 flex max-w-[600px] items-center gap-3 rounded-2xl border border-slate-200/90 bg-white p-2 pl-4 shadow-[0_14px_40px_rgba(45,50,90,0.10)] transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-100/70">
          <Search className="shrink-0 text-slate-400" size={20} />
          <input
            type="search"
            value={query}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search 16+ handpicked tools..."
            aria-label="Search tools"
            className="min-w-0 flex-1 border-0 bg-transparent py-3 text-sm text-ink outline-none placeholder:text-slate-400 sm:text-base"
          />
          <button onClick={onExplore} className="button-primary hidden sm:flex">
            Search
          </button>
          <button onClick={onExplore} aria-label="Show matching tools" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-white sm:hidden">
            <Search size={18} />
          </button>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 sm:text-sm">
          <span className="mr-1">Popular:</span>
          {['ChatGPT', 'Canva', 'Notion'].map((name) => (
            <button key={name} onClick={() => onSearch(name)} className="rounded-full border border-slate-200/80 bg-white/70 px-3 py-1.5 font-medium text-slate-600 transition hover:border-violet-200 hover:text-violet-700">
              {name}
            </button>
          ))}
        </div>
        <button onClick={onExplore} className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-brand">
          Explore the collection <ArrowDown size={15} />
        </button>
      </div>
    </section>
  )
}

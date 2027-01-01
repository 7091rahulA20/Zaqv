import { Search, X } from 'lucide-react'
import ProfileCard from './ProfileCard.jsx'

export default function HeroSection({
  query,
  onSearchChange,
  onClearSearch,
  onSearchSubmit,
  toolCount,
  categoryCount,
  onExplore,
}) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSearchSubmit()
  }

  return (
    <section
      id="hero"
      className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-6 sm:px-8 sm:pb-10 sm:pt-8"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column (~55% -> 7/12 cols on lg) */}
        <div className="lg:col-span-7">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#063D2D]">
            YOUR EVERYDAY TOOLS, ALL IN ONE PLACE
          </p>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[58px]">
            <span className="text-[#063D2D]">Make room for </span>
            <span className="text-[#F5B629]">better creations.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#69675C] sm:text-base">
            Everything you need to create professional resumes, PVC ID cards,
            passport-size photos and stunning designs — thoughtfully collected
            in one simple hub.
          </p>

          {/* Decorative yellow underline + hand-drawn heart */}
          <div className="mt-3 inline-flex items-center gap-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 220 12"
              className="h-3 w-44 text-[#F5B629] sm:w-52"
              fill="none"
            >
              <path
                d="M3 8.5C58 2.5 148 2.5 217 7.5"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 28 26"
              className="h-5 w-5 text-[#F5B629]"
              fill="none"
            >
              <path
                d="M14 23.5C14 23.5 3.5 16.4 3.5 8.9C3.5 5.4 6.2 2.8 9.4 2.8C11.4 2.8 13.1 3.9 14 5.5C14.9 3.9 16.6 2.8 18.6 2.8C21.8 2.8 24.5 5.4 24.5 8.9C24.5 16.4 14 23.5 14 23.5Z"
                fill="currentColor"
                stroke="#063D2D"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Functional Search Bar */}
          <form
            onSubmit={handleSubmit}
            role="search"
            aria-label="Search tools"
            className="mt-5 flex max-w-xl items-center gap-2 rounded-full border border-[#DCD2B9] bg-[#FFFDF6] p-1.5 pl-4 shadow-stats transition-shadow focus-within:border-[#063D2D] focus-within:shadow-card"
          >
            <Search
              className="h-4 w-4 shrink-0 text-[#69675C]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Find a tool"
              aria-label="Find a tool"
              className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm text-[#17251F] outline-none placeholder:text-[#69675C]/80"
            />
            {query && (
              <button
                type="button"
                onClick={onClearSearch}
                aria-label="Clear search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#69675C] transition-colors hover:bg-[#F8F1DF] hover:text-[#17251F]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#063D2D] px-4 py-2 text-xs font-semibold text-[#FFFDF6] transition-colors hover:bg-[#082F25]"
            >
              <span>Search</span>
            </button>
          </form>
        </div>

        {/* Right column (~45% -> 5/12 cols on lg) */}
        <div className="lg:col-span-5">
          <ProfileCard
            toolCount={toolCount}
            categoryCount={categoryCount}
            onExplore={onExplore}
          />
        </div>
      </div>
    </section>
  )
}

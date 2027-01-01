import { Search, SearchX, X } from 'lucide-react'
import ProjectCard from './ProjectCard.jsx'

export default function ProjectGrid({
  tools,
  categories,
  activeCategory,
  onSelectCategory,
  query,
  onSearchChange,
  onClearSearch,
  onNavigatePath,
  showStandaloneSearch = false,
}) {
  return (
    <section
      id="tools-collection"
      aria-label="Explore the Collection"
      className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16"
    >
      {/* Section Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-hand text-xl font-bold text-[#D99B16]">
            Curated Online Tools
          </p>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#063D2D] sm:text-3xl">
            Explore the Collection
          </h2>
        </div>

        <p className="text-xs font-semibold text-[#69675C]">
          Showing {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
          {query.trim() ? ` for "${query.trim()}"` : ''}
        </p>
      </div>

      {/* Standalone search bar when on Explore Tools view */}
      {showStandaloneSearch && (
        <div className="mb-6">
          <div className="flex max-w-xl items-center gap-2 rounded-full border border-[#DCD2B9] bg-[#FFFDF6] p-1.5 pl-4 shadow-stats transition-shadow focus-within:border-[#063D2D] focus-within:shadow-card">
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
          </div>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                isActive
                  ? 'border-[#063D2D] bg-[#063D2D] text-[#FFFDF6]'
                  : 'border-[#DCD2B9] bg-[#FFFDF6] text-[#69675C] hover:border-[#063D2D] hover:text-[#063D2D]'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* Tools Grid or Empty State */}
      {tools.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {tools.map((tool, index) => (
            <ProjectCard
              key={tool.id}
              tool={tool}
              index={index}
              onNavigatePath={onNavigatePath}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[240px] flex-col items-center justify-center rounded-[22px] border border-dashed border-[#DCD2B9] bg-[#FFFDF6] px-6 py-12 text-center shadow-stats">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F5B629] text-[#063D2D]">
            <SearchX className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="font-display text-lg font-bold text-[#17251F]">
            No tools found
          </h3>
          <p className="mt-1 max-w-md text-sm text-[#69675C]">
            We couldn&apos;t find any tools matching &ldquo;{query}&rdquo;. Try a
            different keyword or clear your search.
          </p>
          {query && (
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#063D2D] px-5 py-2 text-xs font-semibold text-[#FFFDF6] transition-colors hover:bg-[#082F25]"
            >
              Clear search
            </button>
          )}
        </div>
      )}
    </section>
  )
}

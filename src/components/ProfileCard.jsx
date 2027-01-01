import { ArrowRight, Layers } from 'lucide-react'

export default function ProfileCard({ toolCount, categoryCount, onExplore }) {
  return (
    <div className="relative overflow-hidden rounded-[24px] bg-[#063D2D] p-6 text-[#FFFDF6] shadow-card sm:p-7">
      {/* Subtle hand-drawn decorative sparkles near upper-right corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="pointer-events-none absolute right-4 top-4 h-10 w-10 text-[#F5B629] opacity-80"
        fill="none"
      >
        <path
          d="M32 6L35 21L50 24L35 27L32 42L29 27L14 24L29 21L32 6Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="51" cy="45" r="2.5" fill="currentColor" />
        <circle cx="14" cy="46" r="1.8" fill="currentColor" />
      </svg>

      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        {/* Circular platform emblem with yellow outline */}
        <div className="relative shrink-0">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-[#F5B629] bg-[#082F25] text-[#F5B629] sm:h-24 sm:w-24">
            <Layers className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true" />
          </div>
        </div>

        {/* Platform summary & CTA */}
        <div className="min-w-0 flex-1 pr-4">
          <p className="font-hand text-lg font-semibold text-[#F5B629]">
            Simple. Fast. Accessible.
          </p>
          <h2 className="mt-0.5 font-display text-xl font-bold tracking-tight text-[#FFFDF6] sm:text-2xl">
            RSAGENCY Tools Hub
          </h2>
          <p className="mt-1 text-sm leading-snug text-[#DCD2B9]">
            {toolCount} curated online tools across {categoryCount} categories,
            ready whenever you are.
          </p>

          <div className="mt-4">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-2 rounded-full bg-[#F5B629] px-4 py-2 text-xs font-bold text-[#082F25] transition-colors duration-200 hover:bg-[#ffd05c]"
            >
              <span>Explore the Collection</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { ArrowRight, CheckCircle2, Compass, Zap } from 'lucide-react'

export default function CaseStudy({ onExploreTools, onAbout }) {
  const highlights = [
    {
      id: 'simple',
      title: 'Simple Access',
      text: 'Jump straight into the tool you need without digging through cluttered menus or endless tabs.',
      icon: Compass,
    },
    {
      id: 'curated',
      title: 'Curated Quality',
      text: 'Every tool in the hub is organized by category so you can find reliable solutions faster.',
      icon: CheckCircle2,
    },
    {
      id: 'ready',
      title: 'Built for Everyday Work',
      text: 'From writing and design to marketing and productivity, everything stays one click away.',
      icon: Zap,
    },
  ]

  return (
    <section
      id="platform-overview"
      aria-label="Platform highlights"
      className="reveal-section mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20"
    >
      <div className="rounded-[28px] bg-[#063D2D] p-6 text-[#FFFDF6] shadow-card sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-9">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <p className="font-hand text-2xl font-bold text-[#F5B629]">
              Why This Platform
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#FFFDF6] sm:text-[26px]">
              One Simple Hub for Everyday Digital Creation
            </h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#F5B629]">
              All-in-One Online Tools
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-[#DCD2B9]">
              We believe creating professional documents and designs should be
              simple and accessible to everyone.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExploreTools}
                className="group inline-flex items-center gap-2 rounded-full bg-[#F5B629] px-5 py-2.5 text-xs font-bold text-[#082F25] transition-colors duration-200 hover:bg-[#ffd05c]"
              >
                <span>Explore Tools</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={onAbout}
                className="inline-flex items-center rounded-full border border-[#1E5947] bg-[#082F25] px-5 py-2.5 text-xs font-semibold text-[#FFFDF6] transition-colors duration-200 hover:border-[#F5B629] hover:text-[#F5B629]"
              >
                About Us
              </button>
            </div>
          </div>

          {/* Center Column: Before & After workflow comparison */}
          <div className="lg:col-span-4">
            <div className="relative flex flex-col items-center gap-4 sm:flex-row sm:items-stretch sm:gap-3">
              <div className="w-full flex-1">
                <div className="aspect-[3/2] overflow-hidden rounded-xl border border-[#1E5947] bg-[#082F25]">
                  <img
                    src="/images/before-redesign.svg"
                    alt="Scattered bookmarks before using the tools hub"
                    width="420"
                    height="280"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 text-center text-xs font-medium text-[#DCD2B9]">
                  Scattered Bookmarks
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-center sm:pb-6">
                <span className="inline-flex h-8 w-8 rotate-90 items-center justify-center rounded-full bg-[#F5B629] text-[#082F25] shadow-md sm:rotate-0">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="w-full flex-1">
                <div className="aspect-[3/2] overflow-hidden rounded-xl border border-[#F5B629]/60 bg-[#082F25]">
                  <img
                    src="/images/after-redesign.svg"
                    alt="Unified all-in-one tools hub"
                    width="420"
                    height="280"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 text-center text-xs font-semibold text-[#F5B629]">
                  One Unified Hub
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4 md:col-span-2 lg:col-span-4">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#1E5947] bg-[#082F25]/70 p-4"
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#F5B629]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-sm font-bold text-[#F5B629]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FFFDF6]/90">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

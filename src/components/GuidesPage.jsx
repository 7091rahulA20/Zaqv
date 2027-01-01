import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import { guides } from '../data/guides.js'
import { tools as allTools } from '../data/tools.js'

export default function GuidesPage({ activeSlug = null, onNavigatePath }) {
  const handleLink = (path) => (event) => {
    event.preventDefault()
    onNavigatePath(path)
  }

  const activeGuide = activeSlug
    ? guides.find((g) => g.slug === activeSlug)
    : null

  if (activeGuide) {
    const related = activeGuide.relatedTools
      .map((id) => allTools.find((t) => t.id === id))
      .filter(Boolean)

    return (
      <article className="relative z-10 mx-auto max-w-4xl px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10">
        <a
          href="/guides"
          onClick={handleLink('/guides')}
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#063D2D] transition-colors hover:text-[#D99B16]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Guides</span>
        </a>

        <div className="rounded-[28px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 shadow-card sm:p-10">
          <span className="inline-flex items-center rounded-full bg-[#F5B629] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#082F25]">
            {activeGuide.readTime}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#063D2D] sm:text-4xl">
            {activeGuide.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#69675C] sm:text-base">
            {activeGuide.summary}
          </p>

          <div className="mt-8 space-y-6 border-t border-[#DCD2B9]/70 pt-6">
            {activeGuide.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-lg font-bold text-[#17251F]">
                  {sec.heading}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#69675C]">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {related.length > 0 && (
            <section className="mt-8 border-t border-[#DCD2B9]/70 pt-6">
              <h2 className="font-display text-lg font-bold text-[#063D2D]">
                Tools Mentioned in This Guide
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {related.map((tool) => (
                  <a
                    key={tool.id}
                    href={`/tools/${tool.id}`}
                    onClick={handleLink(`/tools/${tool.id}`)}
                    className="group flex items-center justify-between rounded-2xl border border-[#DCD2B9] bg-[#F8F1DF]/60 p-4 transition-colors hover:border-[#063D2D]"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-[#17251F]">
                        {tool.name}
                      </p>
                      <p className="text-xs text-[#69675C]">{tool.category}</p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-[#063D2D] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    )
  }

  return (
    <section
      aria-label="Guides"
      className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10"
    >
      <div className="max-w-2xl">
        <p className="font-hand text-2xl font-bold text-[#D99B16]">
          Practical Guides
        </p>
        <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-[#063D2D] sm:text-5xl">
          How-To Guides &amp; Workflows
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#69675C] sm:text-base">
          Clear, step-by-step guides to help you get more out of the online
          tools in our collection.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col rounded-[22px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5B629] text-[#063D2D]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-[#69675C]">
                {guide.readTime}
              </span>
            </div>

            <h2 className="mt-4 font-display text-lg font-bold leading-snug text-[#17251F]">
              <a
                href={`/guides/${guide.slug}`}
                onClick={handleLink(`/guides/${guide.slug}`)}
                className="transition-colors hover:text-[#063D2D]"
              >
                {guide.title}
              </a>
            </h2>

            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#69675C]">
              {guide.summary}
            </p>

            <a
              href={`/guides/${guide.slug}`}
              onClick={handleLink(`/guides/${guide.slug}`)}
              className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#063D2D] px-4 py-2.5 text-xs font-semibold text-[#FFFDF6] transition-colors hover:bg-[#082F25]"
            >
              <span>Read Guide</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#F5B629] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

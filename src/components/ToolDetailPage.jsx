import { ArrowRight, Check, ChevronRight, HelpCircle, ListChecks } from 'lucide-react'
import { getToolSeo } from '../data/seoConfig.js'
import { tools as allTools } from '../data/tools.js'

export default function ToolDetailPage({ tool, onNavigatePath }) {
  const seo = getToolSeo(tool)
  const Icon = tool.icon
  const relatedTools = (seo.related || [])
    .map((id) => allTools.find((item) => item.id === id))
    .filter(Boolean)

  const handleLinkClick = (path) => (event) => {
    event.preventDefault()
    onNavigatePath(path)
  }

  return (
    <article className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-8">
      {/* Breadcrumb navigation */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#69675C]"
      >
        <a
          href="/"
          onClick={handleLinkClick('/')}
          className="transition-colors hover:text-[#063D2D]"
        >
          Home
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <a
          href="/tools"
          onClick={handleLinkClick('/tools')}
          className="transition-colors hover:text-[#063D2D]"
        >
          Explore Tools
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#063D2D]">{tool.name}</span>
      </nav>

      {/* Hero Header Card */}
      <div className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 shadow-card sm:p-8 lg:grid-cols-12 lg:p-10">
        <div className="lg:col-span-8">
          <span className="inline-flex items-center rounded-full bg-[#F5B629] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#082F25]">
            {tool.category}
          </span>

          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#063D2D] sm:text-4xl lg:text-5xl">
            {seo.h1}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#69675C] sm:text-base">
            {seo.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={tool.link}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#063D2D] px-6 py-3 text-xs font-semibold text-[#FFFDF6] transition-colors hover:bg-[#082F25]"
            >
              <span>Open {tool.name}</span>
              <ArrowRight
                className="h-4 w-4 text-[#F5B629] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="/tools"
              onClick={handleLinkClick('/tools')}
              className="inline-flex items-center rounded-full border border-[#DCD2B9] bg-[#F8F1DF] px-5 py-3 text-xs font-semibold text-[#17251F] transition-colors hover:border-[#063D2D] hover:text-[#063D2D]"
            >
              Browse All Tools
            </a>
            <a
              href="/guides"
              onClick={handleLinkClick('/guides')}
              className="inline-flex items-center rounded-full border border-[#DCD2B9] bg-[#FFFDF6] px-5 py-3 text-xs font-semibold text-[#063D2D] transition-colors hover:border-[#063D2D]"
            >
              How-To Guides
            </a>
            <a
              href="/about"
              onClick={handleLinkClick('/about')}
              className="inline-flex items-center rounded-full border border-[#DCD2B9] bg-[#FFFDF6] px-5 py-3 text-xs font-semibold text-[#69675C] transition-colors hover:border-[#063D2D] hover:text-[#063D2D]"
            >
              About ZAQV
            </a>
            <a
              href="/contact"
              onClick={handleLinkClick('/contact')}
              className="inline-flex items-center rounded-full border border-[#DCD2B9] bg-[#FFFDF6] px-5 py-3 text-xs font-semibold text-[#69675C] transition-colors hover:border-[#063D2D] hover:text-[#063D2D]"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-4 lg:justify-end">
          <div className="flex h-36 w-36 items-center justify-center rounded-[28px] bg-[#063D2D] text-[#F5B629] shadow-card sm:h-44 sm:w-44">
            <Icon className="h-16 w-16 sm:h-20 sm:w-20" strokeWidth={1.7} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Features & How-to-use */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-[24px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 shadow-stats sm:p-7">
          <h2 className="font-display text-xl font-bold text-[#17251F]">
            Key Features &amp; Benefits
          </h2>
          <ul className="mt-4 space-y-3">
            {seo.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#69675C]"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#063D2D] text-[#F5B629]">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[24px] bg-[#063D2D] p-6 text-[#FFFDF6] shadow-stats sm:p-7">
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-[#F5B629]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#FFFDF6]">
              How to Use {tool.name}
            </h2>
          </div>
          <ol className="mt-4 space-y-3">
            {seo.steps.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#DCD2B9]"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5B629] font-display text-xs font-bold text-[#082F25]">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* FAQs */}
      {seo.faqs && seo.faqs.length > 0 && (
        <section className="mt-8 rounded-[24px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 shadow-stats sm:p-7">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-[#063D2D]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#17251F]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {seo.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#DCD2B9]/70 bg-[#F8F1DF]/60 p-4"
              >
                <h3 className="font-display text-sm font-bold text-[#063D2D]">
                  {faq.q}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#69675C]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Internal Links to Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-[#063D2D]">
            Related Online Tools
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedTools.map((rel) => {
              const RelIcon = rel.icon
              return (
                <a
                  key={rel.id}
                  href={`/tools/${rel.id}`}
                  onClick={handleLinkClick(`/tools/${rel.id}`)}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#DCD2B9] bg-[#FFFDF6] p-4 shadow-stats transition-all hover:-translate-y-0.5 hover:border-[#063D2D]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F1DF] text-[#063D2D]">
                    <RelIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-bold text-[#17251F] group-hover:text-[#063D2D]">
                      {rel.name}
                    </p>
                    <p className="truncate text-xs text-[#69675C]">
                      {rel.category}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#69675C] transition-transform group-hover:translate-x-1 group-hover:text-[#063D2D]"
                    aria-hidden="true"
                  />
                </a>
              )
            })}
          </div>
        </section>
      )}
    </article>
  )
}

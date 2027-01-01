import { ArrowLeft, Compass } from 'lucide-react'

export default function NotFoundPage({ onNavigatePath }) {
  const handleLink = (path) => (event) => {
    event.preventDefault()
    onNavigatePath(path)
  }

  return (
    <section
      aria-label="Page not found"
      className="relative z-10 mx-auto max-w-3xl px-5 pb-20 pt-10 text-center sm:px-8 sm:pt-14"
    >
      <div className="rounded-[28px] border border-[#DCD2B9] bg-[#FFFDF6] p-8 shadow-card sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5B629] text-[#063D2D]">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-4 font-hand text-2xl font-bold text-[#D99B16]">
          404 — Page Not Found
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#063D2D] sm:text-4xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#69675C] sm:text-base">
          The link you followed may be outdated or mistyped. You can return to
          the ZAQV homepage or browse our collection of online tools.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            onClick={handleLink('/')}
            className="inline-flex items-center gap-2 rounded-full bg-[#063D2D] px-6 py-2.5 text-xs font-semibold text-[#FFFDF6] transition-colors hover:bg-[#082F25]"
          >
            <ArrowLeft className="h-4 w-4 text-[#F5B629]" aria-hidden="true" />
            <span>Back to Home</span>
          </a>
          <a
            href="/tools"
            onClick={handleLink('/tools')}
            className="inline-flex items-center rounded-full border border-[#DCD2B9] bg-[#F8F1DF] px-5 py-2.5 text-xs font-semibold text-[#17251F] transition-colors hover:border-[#063D2D] hover:text-[#063D2D]"
          >
            Explore Tools
          </a>
        </div>
      </div>
    </section>
  )
}

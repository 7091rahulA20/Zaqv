import { ArrowRight, Check, Sparkles, Target } from 'lucide-react'

const offerings = [
  'Easy-to-use online tools.',
  'Resume creation.',
  'PVC ID card creation.',
  'Passport-size photo preparation.',
  'Poster and creative design tools.',
  'Convenient access to multiple tools in one platform.',
]

export default function AboutPage({ onExploreTools, onContact }) {
  return (
    <section
      aria-label="About Us"
      className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10"
    >
      {/* Top Heading Block */}
      <div className="max-w-3xl">
        <p className="font-hand text-2xl font-bold text-[#D99B16]">
          About Our Platform
        </p>
        <h1 className="mt-1 font-display text-4xl font-extrabold leading-tight tracking-tight text-[#063D2D] sm:text-5xl">
          About Our Platform
        </h1>
        <p className="mt-4 text-lg font-medium leading-relaxed text-[#17251F] sm:text-xl">
          We believe creating professional documents and designs should be
          simple and accessible to everyone.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[#69675C] sm:text-base">
          Our All-in-One Online Tools Platform brings useful creative and
          productivity tools together in one convenient place. Whether you want
          to build a professional resume, create a PVC ID card, prepare a
          passport-size photo or design an attractive poster, our platform helps
          you get started easily.
        </p>
      </div>

      {/* Mission & What We Offer Two-Column Editorial Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Our Mission (Dark Forest Green Card) */}
        <div className="flex flex-col justify-between rounded-[24px] bg-[#063D2D] p-6 text-[#FFFDF6] shadow-card sm:p-8 lg:col-span-5">
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5B629] text-[#063D2D]">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-5 font-hand text-2xl font-bold text-[#F5B629]">
              Our Mission
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#FFFDF6]">
              Simple, Useful &amp; Accessible
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#DCD2B9] sm:text-base">
              To make everyday digital creation easier by providing simple,
              useful and accessible online tools.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onExploreTools}
              className="group inline-flex items-center gap-2 rounded-full bg-[#F5B629] px-5 py-2.5 text-xs font-bold text-[#082F25] transition-colors hover:bg-[#ffd05c]"
            >
              <span>Explore Tools</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={onContact}
              className="inline-flex items-center rounded-full border border-[#1E5947] bg-[#082F25] px-5 py-2.5 text-xs font-semibold text-[#FFFDF6] transition-colors hover:border-[#F5B629] hover:text-[#F5B629]"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* What We Offer (Cream Card) */}
        <div className="rounded-[24px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 shadow-card sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5B629] text-[#063D2D]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-bold text-[#17251F]">
              What We Offer
            </h2>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {offerings.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-[#DCD2B9]/70 bg-[#F8F1DF]/60 p-4"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#063D2D] text-[#F5B629]">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-snug text-[#17251F]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

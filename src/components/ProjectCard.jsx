import { ArrowRight } from 'lucide-react'

export default function ProjectCard({ tool, index, onNavigatePath }) {
  const Icon = tool.icon
  const displayNumber = String(index + 1).padStart(2, '0')
  const detailPath = `/tools/${tool.id}`

  const handleDetailClick = (event) => {
    if (!onNavigatePath) return
    event.preventDefault()
    onNavigatePath(detailPath)
  }

  return (
    <article
      style={{ transitionDelay: `${Math.min(index * 45, 300)}ms` }}
      className="reveal-card group flex h-full flex-col rounded-[22px] border border-[#DCD2B9] bg-[#FFFDF6] p-4 shadow-card transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-card-hover"
    >
      {/* Top preview surface with overlapping dark green circular number */}
      <a
        href={detailPath}
        onClick={handleDetailClick}
        aria-label={`View ${tool.name} details`}
        className="relative mb-4 block"
      >
{/* Top preview surface with overlapping dark green circular number */}
<a
  href={detailPath}
  onClick={handleDetailClick}
  aria-label={`View ${tool.name} details`}
  className="relative mb-4 block"
>
  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[14px] border border-[#DCD2B9]/70 bg-[#F8F1DF] transition-colors duration-300 group-hover:bg-[#f3ead3]">

    {tool.image ? (
      <img
        src={tool.image}
        alt={`${tool.name} preview`}
        loading="lazy"
        className="block h-full w-full object-contain p-3 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    ) : (
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#DCD2B9] bg-[#FFFDF6] text-[#063D2D] shadow-sm transition-transform duration-300 ease-out group-hover:scale-105">
        <Icon
          className="h-7 w-7"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </div>
    )}

  </div>

  <span
    aria-label={`Tool ${displayNumber}`}
    className="absolute -left-1.5 -top-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#FFFDF6] bg-[#063D2D] font-display text-xs font-bold text-[#F5B629] shadow-sm"
  >
    {displayNumber}
  </span>

  {tool.badge && (
    <span className="absolute right-2.5 top-2.5 rounded-full bg-[#F5B629] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082F25]">
      {tool.badge}
    </span>
  )}
</a>
        <span
          aria-label={`Tool ${displayNumber}`}
          className="absolute -left-1.5 -top-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#FFFDF6] bg-[#063D2D] font-display text-xs font-bold text-[#F5B629] shadow-sm"
        >
          {displayNumber}
        </span>
        {tool.badge && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-[#F5B629] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082F25]">
            {tool.badge}
          </span>
        )}
      </a>

      {/* Title, category, description */}
      <div className="flex-1">
        <h3 className="font-display text-[17px] font-bold leading-snug text-[#17251F]">
          <a
            href={detailPath}
            onClick={handleDetailClick}
            className="transition-colors hover:text-[#063D2D]"
          >
            {tool.name}
          </a>
        </h3>
        <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#D99B16]">
          {tool.category}
        </p>

        <p className="mt-3 border-t border-[#DCD2B9]/60 pt-3 text-[13px] leading-relaxed text-[#69675C]">
          {tool.description}
        </p>
      </div>

      {/* Full-width dark forest green CTA button linking to the actual existing tool route */}
      <a
        href={tool.link}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${tool.name} in a new tab`}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#063D2D] px-4 py-2.5 text-xs font-semibold text-[#FFFDF6] transition-colors duration-200 hover:bg-[#082F25] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B629]"
      >
        <span>Open Tool</span>
        <ArrowRight
          className="h-3.5 w-3.5 text-[#F5B629] transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </a>
    </article>
  )
}

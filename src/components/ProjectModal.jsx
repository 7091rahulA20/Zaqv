import { Check, X } from 'lucide-react'
import { useEffect } from 'react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#082F25]/70 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-[24px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 text-[#17251F] shadow-card-hover sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCD2B9] bg-[#F8F1DF] text-[#17251F] transition-colors hover:bg-[#063D2D] hover:text-[#FFFDF6]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mb-4 aspect-[16/10] overflow-hidden rounded-xl border border-[#DCD2B9] bg-[#F8F1DF]">
          <img
            src={project.image}
            alt={project.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <span className="inline-flex items-center rounded-full bg-[#063D2D] px-3 py-1 text-[11px] font-bold text-[#F5B629]">
          Project {project.number}
        </span>

        <h3
          id="project-modal-title"
          className="mt-3 font-display text-2xl font-bold text-[#17251F]"
        >
          {project.title}
        </h3>
        <p className="mt-0.5 text-xs font-semibold text-[#D99B16]">
          {project.category}
        </p>

        <ul className="mt-4 space-y-2 border-t border-[#DCD2B9] pt-4">
          {project.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2 text-sm text-[#69675C]"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#063D2D]"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#063D2D] px-5 py-2.5 text-xs font-semibold text-[#FFFDF6] transition-colors hover:bg-[#082F25]"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  )
}

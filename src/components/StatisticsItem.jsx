import { Award, Briefcase, Clock, Users } from 'lucide-react'

const iconMap = {
  briefcase: Briefcase,
  users: Users,
  award: Award,
  clock: Clock,
}

export default function StatisticsItem({ stat }) {
  const Icon = iconMap[stat.icon] || Briefcase

  return (
    <div className="flex items-center justify-center gap-3.5 px-4 py-5 sm:px-5 sm:py-6">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5B629] text-[#063D2D] shadow-sm">
        <Icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="font-display text-2xl font-extrabold leading-none tracking-tight text-[#17251F] sm:text-[28px]">
          {stat.value}
        </p>
        <p className="mt-1 text-xs font-medium text-[#69675C] sm:text-[13px]">
          {stat.label}
        </p>
      </div>
    </div>
  )
}

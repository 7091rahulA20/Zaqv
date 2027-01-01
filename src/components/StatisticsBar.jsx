import StatisticsItem from './StatisticsItem.jsx'

export default function StatisticsBar({ stats }) {
  return (
    <section
      aria-label="Portfolio statistics"
      className="reveal-section mx-auto max-w-7xl px-5 pb-10 sm:px-8 sm:pb-12"
    >
      <div className="overflow-hidden rounded-[22px] border border-[#DCD2B9] bg-[#FFFDF6] shadow-stats">
        <div className="grid grid-cols-2 divide-x divide-y divide-[#DCD2B9] lg:grid-cols-4 lg:divide-y-0">
          {stats.map((stat) => (
            <StatisticsItem key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}

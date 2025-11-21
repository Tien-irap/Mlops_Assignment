interface MetricCardProps {
  title: string
  value: string
  subtitle: string
  icon: React.ReactNode
  trend?: 'up' | 'down'
}

export default function MetricCard({ title, value, subtitle, icon, trend }: MetricCardProps) {
  return (
    <div className="group relative bg-gradient-to-br from-purple-900/40 via-indigo-900/30 to-purple-800/40 backdrop-blur-md border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          {trend && (
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${trend === 'up' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
              {trend === 'up' ? '↑ UP' : '↓ DOWN'}
            </span>
          )}
        </div>
        <h3 className="text-purple-300/80 text-sm font-semibold mb-2 uppercase tracking-wide">{title}</h3>
        <p className="text-white text-4xl font-bold mb-2 bg-gradient-to-r from-purple-200 to-indigo-200 bg-clip-text text-transparent">{value}</p>
        <p className="text-purple-400/60 text-sm">{subtitle}</p>
      </div>
    </div>
  )
}

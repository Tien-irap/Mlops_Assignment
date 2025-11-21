'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface ModelMetrics {
  model: string
  train_rmse: number
  train_mae: number
  train_r2: number
  test_rmse: number
  test_mae: number
  test_r2: number
}

interface MetricsChartProps {
  metrics: ModelMetrics[]
  title: string
  type: 'train' | 'test'
}

export default function MetricsChart({ metrics, title, type }: MetricsChartProps) {
  const data = metrics.map(m => ({
    name: m.model,
    RMSE: type === 'train' ? m.train_rmse : m.test_rmse,
    MAE: type === 'train' ? m.train_mae : m.test_mae,
    'R² Score': type === 'train' ? m.train_r2 : m.test_r2,
  }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gradient-to-br from-purple-900/90 via-indigo-900/90 to-purple-800/90 backdrop-blur-md border border-purple-400/30 rounded-xl p-4 shadow-2xl">
          <p className="text-white font-bold mb-3 capitalize text-lg">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm mb-1 font-medium" style={{ color: entry.color }}>
              {entry.name}: <span className="font-bold">{entry.value.toFixed(4)}</span>
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-gradient-to-br from-purple-900/40 via-indigo-900/30 to-purple-800/40 backdrop-blur-md border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/40 transition-all duration-300">
      <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-200 to-indigo-200 bg-clip-text mb-6">{title}</h2>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b21a8" opacity={0.2} />
          <XAxis 
            dataKey="name" 
            stroke="#c084fc"
            tick={{ fill: '#c084fc', fontWeight: 600 }}
            axisLine={{ stroke: '#7c3aed' }}
          />
          <YAxis 
            stroke="#c084fc"
            tick={{ fill: '#c084fc', fontWeight: 600 }}
            axisLine={{ stroke: '#7c3aed' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ color: '#fff', fontWeight: 600 }}
            iconType="circle"
          />
          <Bar dataKey="RMSE" fill="#a78bfa" radius={[8, 8, 0, 0]} />
          <Bar dataKey="MAE" fill="#c084fc" radius={[8, 8, 0, 0]} />
          <Bar dataKey="R² Score" fill="#e879f9" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

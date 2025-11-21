'use client'

interface ModelMetrics {
  model: string
  train_rmse: number
  train_mae: number
  train_r2: number
  test_rmse: number
  test_mae: number
  test_r2: number
  mlflow_run_id: string
  timestamp?: string
}

interface ModelComparisonProps {
  metrics: ModelMetrics[]
}

export default function ModelComparison({ metrics }: ModelComparisonProps) {
  const getBestValue = (metricName: keyof ModelMetrics, higher: boolean = false) => {
    if (metrics.length === 0) return null
    const values = metrics.map(m => m[metricName] as number)
    return higher ? Math.max(...values) : Math.min(...values)
  }

  const isBestValue = (value: number, metricName: keyof ModelMetrics, higher: boolean = false) => {
    const bestValue = getBestValue(metricName, higher)
    return value === bestValue
  }

  return (
    <div className="bg-gradient-to-br from-purple-900/40 via-indigo-900/30 to-purple-800/40 backdrop-blur-md border border-purple-500/20 rounded-2xl p-8 hover:border-purple-400/40 transition-all duration-300">
      <h2 className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-200 to-indigo-200 bg-clip-text mb-8">Model Comparison</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-purple-500/30">
              <th className="text-left py-4 px-4 text-purple-200 font-bold uppercase tracking-wider text-sm">Model</th>
              <th className="text-right py-4 px-4 text-purple-200 font-bold uppercase tracking-wider text-sm">Train RMSE</th>
              <th className="text-right py-4 px-4 text-purple-200 font-bold uppercase tracking-wider text-sm">Train MAE</th>
              <th className="text-right py-4 px-4 text-purple-200 font-bold uppercase tracking-wider text-sm">Train R²</th>
              <th className="text-right py-4 px-4 text-purple-200 font-bold uppercase tracking-wider text-sm">Test RMSE</th>
              <th className="text-right py-4 px-4 text-purple-200 font-bold uppercase tracking-wider text-sm">Test MAE</th>
              <th className="text-right py-4 px-4 text-purple-200 font-bold uppercase tracking-wider text-sm">Test R²</th>
              <th className="text-right py-4 px-4 text-purple-200 font-bold uppercase tracking-wider text-sm">Run ID</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((metric, index) => (
              <tr 
                key={index}
                className="border-b border-purple-500/10 hover:bg-purple-500/10 transition-all duration-200"
              >
                <td className="py-4 px-4">
                  <span className="text-white font-bold capitalize bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 rounded-full text-sm shadow-lg">
                    {metric.model}
                  </span>
                </td>
                <td className={`text-right py-4 px-4 font-semibold ${
                  isBestValue(metric.train_rmse, 'train_rmse') 
                    ? 'text-emerald-300 font-bold bg-emerald-500/10 rounded' 
                    : 'text-purple-200'
                }`}>
                  {metric.train_rmse.toFixed(6)}
                </td>
                <td className={`text-right py-4 px-4 font-semibold ${
                  isBestValue(metric.train_mae, 'train_mae') 
                    ? 'text-emerald-300 font-bold bg-emerald-500/10 rounded' 
                    : 'text-purple-200'
                }`}>
                  {metric.train_mae.toFixed(6)}
                </td>
                <td className={`text-right py-4 px-4 font-semibold ${
                  isBestValue(metric.train_r2, 'train_r2', true) 
                    ? 'text-emerald-300 font-bold bg-emerald-500/10 rounded' 
                    : 'text-purple-200'
                }`}>
                  {metric.train_r2.toFixed(6)}
                </td>
                <td className={`text-right py-4 px-4 font-semibold ${
                  isBestValue(metric.test_rmse, 'test_rmse') 
                    ? 'text-emerald-300 font-bold bg-emerald-500/10 rounded' 
                    : 'text-purple-200'
                }`}>
                  {metric.test_rmse.toFixed(6)}
                </td>
                <td className={`text-right py-4 px-4 font-semibold ${
                  isBestValue(metric.test_mae, 'test_mae') 
                    ? 'text-emerald-300 font-bold bg-emerald-500/10 rounded' 
                    : 'text-purple-200'
                }`}>
                  {metric.test_mae.toFixed(6)}
                </td>
                <td className={`text-right py-4 px-4 font-semibold ${
                  isBestValue(metric.test_r2, 'test_r2', true) 
                    ? 'text-emerald-300 font-bold bg-emerald-500/10 rounded' 
                    : 'text-purple-200'
                }`}>
                  {metric.test_r2.toFixed(6)}
                </td>
                <td className="text-right py-4 px-4 text-indigo-300 font-mono text-xs">
                  {metric.mlflow_run_id.substring(0, 8)}...
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {metrics.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4 animate-pulse-slow">📊</div>
          <p className="text-purple-300/60 text-lg">No metrics available. Train some models first!</p>
        </div>
      )}
    </div>
  )
}

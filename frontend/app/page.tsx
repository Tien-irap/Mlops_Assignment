'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { Activity, TrendingUp, Target, Zap } from 'lucide-react'
import MetricsChart from '@/components/MetricsChart'
import ModelComparison from '@/components/ModelComparison'
import MetricCard from '@/components/MetricCard'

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

export default function Home() {
  const [metrics, setMetrics] = useState<ModelMetrics[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedModel, setSelectedModel] = useState<string>('all')

  useEffect(() => {
    fetchMetrics()
  }, [])

  const fetchMetrics = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/metrics.json')
      setMetrics(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch metrics. Please ensure metrics.json exists.')
      console.error('Error fetching metrics:', err)
    } finally {
      setLoading(false)
    }
  }

  const getBestModel = () => {
    if (metrics.length === 0) return null
    return metrics.reduce((best, current) => 
      current.test_r2 > best.test_r2 ? current : best
    )
  }

  const getAverageMetric = (metricName: keyof ModelMetrics) => {
    if (metrics.length === 0) return 0
    const sum = metrics.reduce((acc, m) => acc + (m[metricName] as number), 0)
    return sum / metrics.length
  }

  const filteredMetrics = selectedModel === 'all' 
    ? metrics 
    : metrics.filter(m => m.model === selectedModel)

  const bestModel = getBestModel()

  if (loading && metrics.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="text-purple-200 text-xl font-semibold animate-pulse">Loading metrics...</p>
        </div>
      </div>
    )
  }

  if (error && metrics.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md bg-gradient-to-br from-rose-900/40 via-red-900/30 to-rose-800/40 backdrop-blur-md border border-rose-500/30 rounded-2xl p-8">
          <div className="text-6xl mb-4 animate-pulse">⚠️</div>
          <h2 className="text-3xl font-bold text-white mb-3">Connection Error</h2>
          <p className="text-rose-200/80 mb-6">{error}</p>
          <button 
            onClick={fetchMetrics}
            className="px-6 py-3 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-rose-500/50 hover:-translate-y-0.5"
          >
            Retry Connection
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-8">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg blur opacity-25 animate-pulse-slow"></div>
              <div className="relative">
                <h1 className="text-5xl font-extrabold text-transparent bg-gradient-to-r from-purple-200 via-indigo-200 to-purple-300 bg-clip-text mb-3 flex items-center gap-4">
                  <Activity className="text-purple-400" size={48} />
                  MLOps Analytics Hub
                </h1>
                <p className="text-purple-300/70 text-xl pl-16">
                  Advanced Model Performance Monitoring
                </p>
              </div>
            </div>
            <button
              onClick={fetchMetrics}
              className="group relative px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-purple-500/50 hover:-translate-y-1 flex items-center gap-2"
            >
              <Zap size={20} className="group-hover:animate-pulse" />
              Refresh Data
            </button>
          </div>

        {/* Model Filter */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <button
            onClick={() => setSelectedModel('all')}
            className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
              selectedModel === 'all'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30 scale-105'
                : 'bg-purple-900/30 text-purple-200 hover:bg-purple-800/40 border border-purple-500/20 hover:border-purple-400/40'
            }`}
          >
            All Models
          </button>
          {Array.from(new Set(metrics.map(m => m.model))).map(model => (
            <button
              key={model}
              onClick={() => setSelectedModel(model)}
              className={`px-5 py-2.5 rounded-xl font-semibold capitalize transition-all duration-300 ${
                selectedModel === model
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30 scale-105'
                  : 'bg-purple-900/30 text-purple-200 hover:bg-purple-800/40 border border-purple-500/20 hover:border-purple-400/40'
              }`}
            >
              {model}
            </button>
          ))}
        </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <MetricCard
            title="Best Model"
            value={bestModel?.model || 'N/A'}
            subtitle={`R² Score: ${bestModel?.test_r2.toFixed(4) || 'N/A'}`}
            icon={<Target className="text-purple-300" size={28} />}
            trend="up"
          />
          <MetricCard
            title="Avg Test RMSE"
            value={getAverageMetric('test_rmse').toFixed(4)}
            subtitle="Root Mean Squared Error"
            icon={<Activity className="text-indigo-300" size={28} />}
          />
          <MetricCard
            title="Avg Test MAE"
            value={getAverageMetric('test_mae').toFixed(4)}
            subtitle="Mean Absolute Error"
            icon={<TrendingUp className="text-purple-300" size={28} />}
          />
          <MetricCard
            title="Total Models"
            value={metrics.length.toString()}
            subtitle="Tracked experiments"
            icon={<Zap className="text-indigo-300" size={28} />}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <MetricsChart 
            metrics={filteredMetrics}
            title="Test Set Performance"
            type="test"
          />
          <MetricsChart 
            metrics={filteredMetrics}
            title="Training Set Performance"
            type="train"
          />
        </div>

        {/* Full Width Model Comparison Table */}
        <ModelComparison metrics={filteredMetrics} />
      </div>
    </main>
  )
}

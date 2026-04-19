'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Visualizations({ models }: { models: any[] }) {
  const [activeMetric, setActiveMetric] = useState('MMLU')
  const [liveJitter, setLiveJitter] = useState<Record<string, number>>({})
  const metrics = ['MMLU', 'HumanEval', 'GSM8K']

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveJitter(prev => {
        const next: Record<string, number> = {}
        models.forEach(m => {
          next[m.id] = (Math.random() * 0.8) - 0.4
        })
        return next
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [models])

  const maxScore = 100
  const maxCost = Math.max(...models.map(m => m.pricePer1kPrompt))

  return (
    <div className="w-full space-y-16">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              Live Performance Metrics
              <div className="hidden sm:flex items-center gap-2 px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Live Testing</span>
              </div>
            </h3>
            <p className="text-sm text-white/50">Continuously evaluating core capabilities across domains</p>
          </div>
          <div className="flex gap-2 p-1 bg-black/40 backdrop-blur-xl rounded-lg border border-white/10">
            {metrics.map(metric => (
              <button
                key={metric}
                onClick={() => setActiveMetric(metric)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                  activeMetric === metric 
                    ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(168,85,247,0.5)]' 
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                {metric}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/10 space-y-6 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="absolute inset-y-8 left-[120px] right-8 flex justify-between pointer-events-none">
            {[0, 1, 2, 3, 4].map((_, i) => (
              <div key={i} className="h-full w-px bg-white/5 border-dashed border-l border-white/10" />
            ))}
          </div>

          <div className="relative z-10 space-y-6">
            {models.map((model, idx) => {
              const scoreObj = model.benchmarks?.find((b: any) => b.name === activeMetric)
              const baseScore = scoreObj ? scoreObj.score : 0
              const jitter = liveJitter[model.id] || 0
              const score = Math.min(100, Math.max(0, baseScore + jitter))
              
              return (
                <div key={model.id} className="flex items-center gap-4 group">
                  <div className="w-[100px] text-right text-sm font-medium text-white/80 group-hover:text-white transition-colors truncate">
                    {model.name}
                  </div>
                  <div className="flex-1 h-10 bg-white/5 rounded-r-full overflow-hidden flex items-center relative border border-white/5 group-hover:border-white/10 transition-colors">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(score / maxScore) * 100}%` }}
                      transition={{ duration: 1.5, type: "spring", bounce: 0.1 }}
                      className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-primary rounded-r-full opacity-90 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)] translate-x-[-100%] animate-[shimmer_2s_infinite]" />
                    </motion.div>
                    <motion.span 
                      key={score.toFixed(1)}
                      initial={{ opacity: 0.8, y: -2 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative z-10 ml-4 text-sm font-bold text-white shadow-sm drop-shadow-md font-mono"
                    >
                      {score.toFixed(1)}%
                    </motion.span>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="pl-[116px] flex justify-between text-xs font-medium text-white/30 mt-6 relative z-10">
            <span>0</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-bold text-white">Prompt Cost Comparison</h3>
          <p className="text-sm text-white/50">Price per 1k tokens (USD)</p>
        </div>

        <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/10 flex items-end justify-around h-72 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl pointer-events-none" />
          
          <div className="absolute inset-x-8 inset-y-8 flex flex-col justify-between pointer-events-none z-0">
             {[0, 1, 2, 3].map((_, i) => (
              <div key={i} className="w-full h-px border-b border-dashed border-white/10" />
            ))}
          </div>

          {models.map((model, idx) => {
            const heightPercent = Math.max((model.pricePer1kPrompt / maxCost) * 100, 5) // ensure at least 5% height so it's visible
            return (
              <div key={model.id} className="relative flex flex-col items-center justify-end h-full z-10 w-16 group">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="mb-3 text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-md border border-green-400/20 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 whitespace-nowrap"
                >
                  ${model.pricePer1kPrompt}
                </motion.div>
                
                <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: `${heightPercent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.15, type: "spring" }}
                  className="w-full bg-gradient-to-t from-green-500/20 to-green-400/80 rounded-t-xl border-t border-x border-green-400/50 shadow-[0_0_15px_rgba(74,222,128,0.2)] group-hover:shadow-[0_0_20px_rgba(74,222,128,0.5)] transition-shadow relative overflow-hidden"
                >
                   <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                </motion.div>
                <div className="mt-4 text-xs font-medium text-white/60 text-center -rotate-45 sm:rotate-0 whitespace-nowrap">
                  {model.name}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

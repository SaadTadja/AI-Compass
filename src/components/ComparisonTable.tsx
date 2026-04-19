'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpDown, Loader2 } from 'lucide-react'

export default function ComparisonTable() {
  const [models, setModels] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchModels() {
      try {
        const res = await fetch('/api/models')
        const data = await res.json()
        if (Array.isArray(data)) {
          setModels(data)
        } else {
          console.error('API Error:', data)
          setModels([])
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchModels()
  }, [])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-white/50">
        <Loader2 className="h-8 w-8 animate-spin mb-4 text-primary" />
        <p>Analyzing model benchmarks...</p>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full overflow-hidden rounded-2xl glass-card border-white/10"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="text-xs text-white/50 uppercase bg-black/40 backdrop-blur-xl border-b border-white/10">
            <tr>
              <th className="px-6 py-5 font-medium flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                Model <ArrowUpDown className="h-3 w-3" />
              </th>
              <th className="px-6 py-5 font-medium">Provider</th>
              <th className="px-6 py-5 font-medium text-right">Context</th>
              <th className="px-6 py-5 font-medium text-right">Prompt Cost</th>
              <th className="px-6 py-5 font-medium text-right">Completion Cost</th>
              <th className="px-6 py-5 font-medium text-center">MMLU Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-background/20">
            {models.map((model, idx) => {
              const mmlu = model.benchmarks?.find((b: any) => b.name === 'MMLU')?.score || 'N/A'
              
              return (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={model.id} 
                  className="group hover:bg-white/[0.03] transition-colors duration-300"
                >
                  <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary/80 group-hover:shadow-[0_0_10px_2px_rgba(168,85,247,0.5)] transition-shadow" />
                    {model.name}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-md bg-white/5 px-2 py-1 text-xs font-medium text-white/70 border border-white/10">
                      {model.provider}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-white/80">{(model.contextLength / 1000)}k</td>
                  <td className="px-6 py-4 text-right text-green-400/80">${model.pricePer1kPrompt}</td>
                  <td className="px-6 py-4 text-right text-green-400/80">${model.pricePer1kCompletion}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-medium ${mmlu !== 'N/A' && mmlu > 85 ? 'bg-primary/20 text-primary-foreground border border-primary/30' : 'bg-white/5 text-white/70 border border-white/10'}`}>
                      {mmlu}{mmlu !== 'N/A' && '%'}
                    </span>
                  </td>
                </motion.tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

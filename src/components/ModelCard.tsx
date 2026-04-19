'use client'

import { motion } from "framer-motion"
import { Cpu, DollarSign, BrainCircuit, CheckCircle2 } from "lucide-react"

export default function ModelCard({ model, index }: { model: any, index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.01 }}
      className="group relative rounded-2xl glass-card overflow-hidden transition-all duration-300 hover:border-white/20"
    >
      {/* Subtle background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative flex flex-col space-y-4 p-6 z-10">
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-semibold text-white/70 mb-3 backdrop-blur-sm">
              {model.provider}
            </span>
            <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all duration-300">
              {model.name}
            </h3>
          </div>
          <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors">
            <BrainCircuit className="h-5 w-5 text-white/70 group-hover:text-primary" />
          </div>
        </div>
        
        <p className="text-sm text-white/60 line-clamp-2 leading-relaxed">
          {model.description}
        </p>
      </div>

      <div className="relative p-6 pt-0 z-10">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-3 rounded-lg bg-white/5 p-3 border border-white/5">
            <Cpu className="h-4 w-4 text-blue-400" />
            <div>
              <p className="text-xs text-white/50">Context Limit</p>
              <p className="text-sm font-medium text-white">{(model.contextLength / 1000)}k</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 rounded-lg bg-white/5 p-3 border border-white/5">
            <DollarSign className="h-4 w-4 text-green-400" />
            <div>
              <p className="text-xs text-white/50">Cost / 1k</p>
              <p className="text-sm font-medium text-white">${model.pricePer1kPrompt}</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">Top Capabilities</p>
          <div className="flex flex-wrap gap-2">
            {model.capabilities.slice(0, 3).map((cap: string) => (
              <span key={cap} className="inline-flex items-center text-xs font-medium text-white/80">
                <CheckCircle2 className="mr-1.5 h-3 w-3 text-primary" />
                {cap}
              </span>
            ))}
            {model.capabilities.length > 3 && (
              <span className="inline-flex items-center text-xs font-medium text-white/40">
                +{model.capabilities.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

'use client'

import { motion } from "framer-motion"
import { Sparkles, ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative overflow-hidden w-full pb-16 pt-24 md:pb-32 md:pt-40">
      {/* Animated Glowing Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-500/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-blue-500/10 rounded-full blur-[120px] mix-blend-screen opacity-50" />

      <div className="container relative z-10 flex max-w-[64rem] flex-col items-center gap-8 text-center mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium backdrop-blur-md"
        >
          <Sparkles className="mr-2 h-4 w-4 text-purple-400" />
          <span className="text-white/80">The ultimate AI evaluation platform</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
        >
          Find the perfect <br className="hidden sm:block" />
          <span className="text-gradient animate-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400">
            AI Model
          </span> for your needs
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          className="max-w-[42rem] leading-relaxed text-muted-foreground sm:text-xl sm:leading-8"
        >
          Compare state-of-the-art models like GPT-4o, Claude 3.5, and Gemini across pricing, context length, benchmarks, and real-world capabilities.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a 
            href="#comparison" 
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-4 px-8 font-medium text-primary-foreground bg-primary transition duration-300 ease-out hover:scale-105 hover:shadow-[0_0_40px_8px_rgba(168,85,247,0.4)]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center">
              Start Comparing
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
          <a 
            href="#methodology" 
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-8 py-4 font-medium text-white transition-all hover:bg-white/10 hover:border-white/20"
          >
            View Methodology
          </a>
        </motion.div>
      </div>
    </section>
  )
}

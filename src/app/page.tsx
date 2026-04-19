import Hero from "@/components/Hero"
import ComparisonTable from "@/components/ComparisonTable"
import ModelCard from "@/components/ModelCard"
import Visualizations from "@/components/Visualizations"
import NewsSection from "@/components/NewsSection"
import { models } from "@/lib/data"

export default async function Home() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <Hero />
      
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-background via-background to-black"></div>
      <div className="fixed top-0 z-[-2] h-screen w-screen bg-[radial-gradient(100%_50%_at_50%_0%,rgba(168,85,247,0.13)_0,rgba(168,85,247,0)_50%,rgba(168,85,247,0)_100%)]"></div>
      
      <section id="comparison" className="relative py-20 space-y-12">
        <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Model Comparison Grid</h2>
          <p className="text-lg text-white/50">A comprehensive, real-time breakdown of performance, context limitations, and pricing models.</p>
        </div>
        
        <ComparisonTable />
      </section>

      <section id="visualizations" className="relative py-20 space-y-12 border-t border-white/5">
        <Visualizations models={models} />
      </section>

      <section id="models" className="relative py-20 space-y-12 border-t border-white/5">
        <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Featured Architectures</h2>
          <p className="text-lg text-white/50">Top tier models curated and highlighted for specific production-grade workloads.</p>
        </div>
        
        {models.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {models.map((model, idx) => (
              <ModelCard key={model.id} model={model} index={idx} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 border rounded-2xl glass-card border-dashed border-white/20">
            <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <span className="text-xl">📊</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No models found</h3>
            <p className="text-white/50 max-w-md text-center">Please add models to the data source to populate the platform with the latest LLM benchmarks.</p>
          </div>
        )}
      </section>

      <section id="news" className="relative py-20 space-y-12 border-t border-white/5">
        <NewsSection />
      </section>

      <section id="methodology" className="relative py-20 space-y-12 border-t border-white/5">
        <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Evaluation Methodology</h2>
          <p className="text-lg text-white/50">Our benchmarks are sourced from standard industry evaluation frameworks.</p>
        </div>
        <div className="rounded-2xl glass-card p-8 border border-white/10 text-white/70 leading-relaxed max-w-4xl mx-auto">
          <p className="mb-4">
            <strong className="text-white">MMLU (Massive Multitask Language Understanding):</strong> Measures a model's multidisciplinary knowledge across 57 subjects including STEM, humanities, and others.
          </p>
          <p className="mb-4">
            <strong className="text-white">HumanEval:</strong> Evaluates coding capabilities by testing if the model can synthesize functional Python programs from docstrings.
          </p>
          <p>
            <strong className="text-white">GSM8K:</strong> Tests high-quality grade school math word problems to gauge multi-step mathematical reasoning.
          </p>
        </div>
      </section>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

function RelativeTime({ baseDate }: { baseDate: string }) {
  const [text, setText] = useState('Updating...');
  
  useEffect(() => {
    const update = () => {
      const diff = Math.floor((new Date().getTime() - new Date(baseDate).getTime()) / 1000);
      if (diff < 60) setText(`Just now`);
      else if (diff < 3600) setText(`${Math.floor(diff/60)} mins ago`);
      else if (diff < 86400) setText(`${Math.floor(diff/3600)} hours ago`);
      else setText(`${Math.floor(diff/86400)} days ago`);
    };
    update();
    const interval = setInterval(update, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [baseDate]);

  return <span>{text}</span>;
}

const now = Date.now();
const newsItems = [
  {
    id: 1,
    title: "OpenAI Launches GPT-5.4: The Unified Agentic Frontier",
    category: "Release",
    date: new Date(now - 2 * 3600 * 1000).toISOString(),
    image: "/news/gpt4o_v2.png",
    description: "The newly released GPT-5.4 excels at complex, autonomous multi-step reasoning workflows, cementing the industry shift from chatbots to fully autonomous agentic AI.",
    link: "https://openai.com/news/"
  },
  {
    id: 2,
    title: "Anthropic's Claude Opus 4.7 Sets New Engineering Standard",
    category: "Release",
    date: new Date(now - 5 * 3600 * 1000).toISOString(),
    image: "/news/claude_v2.png",
    description: "Anthropic released a major upgrade to Opus, drastically improving its vision capabilities and its rigor in handling long-running, complex software engineering tasks.",
    link: "https://www.anthropic.com/news"
  },
  {
    id: 3,
    title: "Project Glasswing: Anthropic Previews 10T Parameter 'Mythos'",
    category: "Research",
    date: new Date(now - 24 * 3600 * 1000).toISOString(),
    image: "/news/alphafold_v2.png",
    description: "Anthropic confirms its most capable model to date, 'Claude Mythos', crossing the 10-trillion-parameter threshold. It is currently restricted to select cybersecurity partners.",
    link: "https://www.anthropic.com/research"
  },
  {
    id: 4,
    title: "Google Drops Gemini 4 Featuring Seamless On-Device AI",
    category: "Release",
    date: new Date(now - 48 * 3600 * 1000).toISOString(),
    image: "/news/gemini_v2.png",
    description: "Google's latest Gemini 4 natively processes text, image, audio, and video while being deeply optimized for edge and on-device deployment via NVIDIA partnerships.",
    link: "https://blog.google/technology/ai/"
  },
  {
    id: 5,
    title: "Zhipu AI Releases GLM-5.1: A 744B Parameter Open-Source MoE",
    category: "Open Source",
    date: new Date(now - 72 * 3600 * 1000).toISOString(),
    image: "/news/mistral_v2.png",
    description: "Challenging proprietary dominance, Zhipu AI has launched a massive open-source MoE model that rivals frontier models on real-world SWE-bench Pro benchmarks.",
    link: "https://www.zhipuai.cn/en/"
  },
  {
    id: 6,
    title: "Agentic AI Adoption Reaches 80% Among Enterprises",
    category: "Industry",
    date: new Date(now - 168 * 3600 * 1000).toISOString(),
    image: "/news/llama_v2.png",
    description: "A massive industry shift has occurred, with nearly 80% of enterprises embedding task-specific AI agents directly into their core business applications and workflows.",
    link: "https://www.gartner.com/en/artificial-intelligence"
  }
]

export default function NewsSection() {
  return (
    <div className="w-full space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 flex items-center gap-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Latest in AI</h2>
          <div className="flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Live Updates</span>
          </div>
        </div>
        <a href="#news" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center transition-colors">
          View all articles <ArrowUpRight className="ml-1 h-4 w-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsItems.map((news, idx) => (
          <motion.article 
            key={news.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative flex flex-col rounded-2xl glass-card overflow-hidden hover:border-white/20 transition-colors"
          >
            <div className="relative h-48 w-full overflow-hidden bg-white/5 border-b border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 opacity-60" />
              <img 
                src={news.image} 
                alt={news.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 z-20">
                <span className="inline-flex items-center rounded-full bg-primary/90 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white shadow-lg border border-white/10">
                  {news.category}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col flex-1 p-6 relative z-20">
              <time className="text-xs font-bold text-red-400/80 mb-3 flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400 opacity-70 animate-ping" />
                <RelativeTime baseDate={news.date} />
              </time>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-tight drop-shadow-sm">
                <a href={news.link} target="_blank" rel="noopener noreferrer">
                  <span className="absolute inset-0 z-10" />
                  {news.title}
                </a>
              </h3>
              <p className="text-sm text-white/60 line-clamp-3 mb-6 flex-1 leading-relaxed">
                {news.description}
              </p>
              
              <a href={news.link} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center text-sm font-semibold text-white/80 group-hover:text-white transition-colors relative z-30">
                Read full story 
                <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

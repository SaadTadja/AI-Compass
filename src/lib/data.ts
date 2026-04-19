export const models = [
  {
    id: "1",
    name: 'GPT-4o',
    provider: 'OpenAI',
    description: 'The most advanced OpenAI model, multimodal and fast.',
    contextLength: 128000,
    pricePer1kPrompt: 0.005,
    pricePer1kCompletion: 0.015,
    capabilities: ['Text', 'Vision', 'Audio', 'Coding', 'Reasoning'],
    benchmarks: [
      { name: 'MMLU', score: 88.7 },
      { name: 'HumanEval', score: 90.2 },
      { name: 'GSM8K', score: 95.6 }
    ]
  },
  {
    id: "2",
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    description: 'Extremely capable and fast model perfect for coding and complex tasks.',
    contextLength: 200000,
    pricePer1kPrompt: 0.003,
    pricePer1kCompletion: 0.015,
    capabilities: ['Text', 'Vision', 'Coding', 'Reasoning'],
    benchmarks: [
      { name: 'MMLU', score: 88.3 },
      { name: 'HumanEval', score: 92.0 },
      { name: 'GSM8K', score: 96.4 }
    ]
  },
  {
    id: "3",
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    description: 'Google’s most powerful model with an enormous context window.',
    contextLength: 2000000,
    pricePer1kPrompt: 0.0035,
    pricePer1kCompletion: 0.0105,
    capabilities: ['Text', 'Vision', 'Audio', 'Video', 'Coding'],
    benchmarks: [
      { name: 'MMLU', score: 85.9 },
      { name: 'HumanEval', score: 84.1 },
      { name: 'GSM8K', score: 91.7 }
    ]
  },
  {
    id: "4",
    name: 'Llama 3 (70B)',
    provider: 'Meta',
    description: 'Highly performant open-source model available for edge and server deployment.',
    contextLength: 8192,
    pricePer1kPrompt: 0.0005,
    pricePer1kCompletion: 0.0015,
    capabilities: ['Text', 'Reasoning'],
    benchmarks: [
      { name: 'MMLU', score: 82.0 },
      { name: 'HumanEval', score: 81.7 },
      { name: 'GSM8K', score: 93.0 }
    ]
  },
  {
    id: "5",
    name: 'Mistral Large 2',
    provider: 'Mistral AI',
    description: 'Top-tier European model with exceptional reasoning and multilingual skills.',
    contextLength: 128000,
    pricePer1kPrompt: 0.003,
    pricePer1kCompletion: 0.009,
    capabilities: ['Text', 'Coding', 'Reasoning', 'Multilingual'],
    benchmarks: [
      { name: 'MMLU', score: 84.0 },
      { name: 'HumanEval', score: 76.2 },
      { name: 'GSM8K', score: 91.0 }
    ]
  },
  {
    id: "6",
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    description: 'Anthropic’s previously most capable model for highly complex tasks.',
    contextLength: 200000,
    pricePer1kPrompt: 0.015,
    pricePer1kCompletion: 0.075,
    capabilities: ['Text', 'Vision', 'Coding', 'Reasoning'],
    benchmarks: [
      { name: 'MMLU', score: 86.8 },
      { name: 'HumanEval', score: 84.9 },
      { name: 'GSM8K', score: 95.0 }
    ]
  },
  {
    id: "7",
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    description: 'Highly capable previous flagship model with vision support.',
    contextLength: 128000,
    pricePer1kPrompt: 0.010,
    pricePer1kCompletion: 0.030,
    capabilities: ['Text', 'Vision', 'Coding', 'Reasoning'],
    benchmarks: [
      { name: 'MMLU', score: 86.4 },
      { name: 'HumanEval', score: 87.1 },
      { name: 'GSM8K', score: 92.0 }
    ]
  },
  {
    id: "8",
    name: 'Gemini 1.5 Flash',
    provider: 'Google',
    description: 'Lightweight, extremely fast model optimized for high-volume tasks.',
    contextLength: 1000000,
    pricePer1kPrompt: 0.00035,
    pricePer1kCompletion: 0.00105,
    capabilities: ['Text', 'Vision', 'Audio', 'Video'],
    benchmarks: [
      { name: 'MMLU', score: 78.9 },
      { name: 'HumanEval', score: 71.5 },
      { name: 'GSM8K', score: 84.5 }
    ]
  },
  {
    id: "9",
    name: 'Command R+',
    provider: 'Cohere',
    description: 'State-of-the-art model designed for enterprise RAG and tool use.',
    contextLength: 128000,
    pricePer1kPrompt: 0.003,
    pricePer1kCompletion: 0.015,
    capabilities: ['Text', 'RAG', 'Tool Use', 'Multilingual'],
    benchmarks: [
      { name: 'MMLU', score: 75.0 },
      { name: 'HumanEval', score: 68.0 },
      { name: 'GSM8K', score: 85.0 }
    ]
  },
  {
    id: "10",
    name: 'Llama 3 (8B)',
    provider: 'Meta',
    description: 'Extremely efficient small open-source model matching previous generation giants.',
    contextLength: 8192,
    pricePer1kPrompt: 0.00005,
    pricePer1kCompletion: 0.00015,
    capabilities: ['Text', 'Fast Inference'],
    benchmarks: [
      { name: 'MMLU', score: 68.4 },
      { name: 'HumanEval', score: 62.2 },
      { name: 'GSM8K', score: 79.6 }
    ]
  }
];

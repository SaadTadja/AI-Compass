import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const models = [
    {
      name: 'GPT-4o',
      provider: 'OpenAI',
      description: 'The most advanced OpenAI model, multimodal and fast.',
      contextLength: 128000,
      pricePer1kPrompt: 0.005,
      pricePer1kCompletion: 0.015,
      capabilities: ['Text', 'Vision', 'Audio', 'Coding', 'Reasoning'],
      benchmarks: {
        create: [
          { name: 'MMLU', score: 88.7 },
          { name: 'HumanEval', score: 90.2 },
          { name: 'GSM8K', score: 95.6 }
        ]
      }
    },
    {
      name: 'Claude 3.5 Sonnet',
      provider: 'Anthropic',
      description: 'Extremely capable and fast model perfect for coding and complex tasks.',
      contextLength: 200000,
      pricePer1kPrompt: 0.003,
      pricePer1kCompletion: 0.015,
      capabilities: ['Text', 'Vision', 'Coding', 'Reasoning'],
      benchmarks: {
        create: [
          { name: 'MMLU', score: 88.3 },
          { name: 'HumanEval', score: 92.0 },
          { name: 'GSM8K', score: 96.4 }
        ]
      }
    },
    {
      name: 'Gemini 1.5 Pro',
      provider: 'Google',
      description: 'Google’s most powerful model with an enormous context window.',
      contextLength: 2000000,
      pricePer1kPrompt: 0.0035,
      pricePer1kCompletion: 0.0105,
      capabilities: ['Text', 'Vision', 'Audio', 'Video', 'Coding'],
      benchmarks: {
        create: [
          { name: 'MMLU', score: 85.9 },
          { name: 'HumanEval', score: 84.1 },
          { name: 'GSM8K', score: 91.7 }
        ]
      }
    },
    {
      name: 'Llama 3 (70B)',
      provider: 'Meta',
      description: 'Highly performant open-source model available for edge and server deployment.',
      contextLength: 8192,
      pricePer1kPrompt: 0.0005,
      pricePer1kCompletion: 0.0015,
      capabilities: ['Text', 'Reasoning'],
      benchmarks: {
        create: [
          { name: 'MMLU', score: 82.0 },
          { name: 'HumanEval', score: 81.7 },
          { name: 'GSM8K', score: 93.0 }
        ]
      }
    }
  ]

  for (const modelData of models) {
    await prisma.model.create({
      data: modelData
    })
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

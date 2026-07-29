# AI Compass

A full-stack web app for comparing large language models on published benchmarks, capabilities and price.

**[Live demo →](https://ai-dashboard-roan-one.vercel.app)**

![Next.js](https://img.shields.io/badge/-Next.js%2014-05122A?style=flat&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/-TypeScript-05122A?style=flat&logo=typescript)
![Prisma](https://img.shields.io/badge/-Prisma-05122A?style=flat&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-05122A?style=flat&logo=postgresql)
![Tailwind](https://img.shields.io/badge/-Tailwind-05122A?style=flat&logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green)

## Why

Choosing a model means weighing three things that are rarely shown together: how it scores on
standard benchmarks, what it can actually do, and what it costs per token. AI Compass puts them
side by side so the trade-off is visible in one view.

## Features

- **Benchmark comparison** — scores across MMLU, HumanEval and GSM8K, comparable across models
- **Cost analysis** — prompt and completion pricing per 1K tokens, so real usage cost is explicit
- **Capability matrix** — what each model supports, and its context-window length
- **Visualizations** — charts for score and price comparison
- **Model news** — a section tracking notable releases

## Data model

Two Prisma models over PostgreSQL:

| Model | Fields |
|---|---|
| `Model` | `name`, `provider`, `description`, `contextLength`, `pricePer1kPrompt`, `pricePer1kCompletion`, `capabilities[]`, timestamps |
| `Benchmark` | `name`, `score`, and a relation back to `Model` |

Benchmarks are a separate related table rather than columns on `Model`, so a new benchmark can be
added without a schema migration.

## Stack

- **Next.js 14** (App Router) with **React 18** and **TypeScript**
- **Prisma 5** over **PostgreSQL**
- **Tailwind CSS**, **Radix UI** primitives, **Framer Motion**
- REST endpoint at `src/app/api/models/route.ts` serving models with filtering and sorting

## Project structure

```
prisma/
  schema.prisma          Model and Benchmark definitions
  seed.ts                seed data
src/
  app/
    api/models/route.ts  REST endpoint
    page.tsx             dashboard
    layout.tsx
  components/
    ComparisonTable.tsx  side-by-side benchmark and price table
    Visualizations.tsx   charts
    ModelCard.tsx        per-model summary
    NewsSection.tsx      release news
    Hero.tsx
  lib/
    prisma.ts            Prisma client singleton
    data.ts
```

## Running locally

Requires Node.js and a PostgreSQL database.

```bash
npm install                       # also runs prisma generate
echo 'DATABASE_URL="postgresql://..."' > .env
npx prisma migrate dev            # create the schema
npm run seed                      # load model and benchmark data
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | development server |
| `npm run build` | `prisma generate` then a production build |
| `npm start` | serve the production build |
| `npm run seed` | populate the database from `prisma/seed.ts` |
| `npm run lint` | ESLint |

## Notes

Benchmark scores and pricing are point-in-time figures from published sources and go out of date as
providers ship new versions and adjust pricing — treat them as a snapshot, and re-seed to refresh.

## License

MIT — see [LICENSE](LICENSE).

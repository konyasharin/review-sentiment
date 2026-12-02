# review-sentiment

Sentiment analysis of English product reviews: an API that classifies reviews and a dashboard that shows the results.
Started as a hackathon prototype; being extended into a comparison of a classic sentiment model and an LLM on quality,
cost and latency.

## Structure

| Path | What |
|---|---|
| `apps/api` | NestJS API, Prisma, Postgres |
| `apps/web` | Next.js dashboard, Mantine, TanStack Query |
| `packages/contracts` | Zod schemas and types shared by the API and the dashboard |

## Dataset

Reviews come from [amazon_polarity](https://huggingface.co/datasets/fancyzhx/amazon_polarity) (Apache 2.0), test
split: 400,000 Amazon reviews labelled positive or negative. A fixed-seed random sample of 100-row pages, loaded through
the Hugging Face datasets-server API, is split into two sets that do not overlap:

| Set | Size | Where |
|---|---|---|
| App data | 2,000 reviews | Postgres, loaded by `pnpm db:seed` |
| Eval set | 250 positive + 250 negative | `apps/api/eval/amazon-500.jsonl`, rebuilt by `pnpm eval:dataset` |

Both commands give the same reviews on every run. The eval set is committed so every model is measured on the same data.

## Run locally

Requires Node 20+, pnpm 10 and a Postgres database (`APP_DATABASE_URL` in `apps/api/.env`).

```sh
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
pnpm --filter @review-sentiment/api db:deploy
pnpm --filter @review-sentiment/api db:seed
pnpm dev
```

`pnpm build`, `pnpm lint`, `pnpm check-types` and `pnpm test` run the same task in every app through Turborepo.

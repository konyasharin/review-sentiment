# review-sentiment

Sentiment analysis of English product reviews: an API that classifies reviews and a dashboard that shows the results
over time and by topic. Started as a hackathon prototype; being extended into a comparison of a classic sentiment
model and an LLM on quality, cost and latency.

## Structure

| Path | What |
|---|---|
| `apps/api` | NestJS API, Prisma, Postgres |
| `apps/web` | Next.js dashboard, Mantine, TanStack Query |

## Run locally

Requires Node 20+ and pnpm 10.

```sh
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
pnpm dev
```

`pnpm build`, `pnpm lint`, `pnpm check-types` and `pnpm test` run the same task in every app through Turborepo.

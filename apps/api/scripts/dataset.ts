import type { LabeledReview, Sentiment } from '@review-sentiment/contracts';
import { z } from 'zod';

const ROWS_URL = 'https://datasets-server.huggingface.co/rows';
const SPLIT_SIZE = 400_000;
const PAGE_SIZE = 100;
const PARALLEL_REQUESTS = 5;
const MAX_ATTEMPTS = 3;
const SEED = 42;

const DB_PAGES = 20;
const EVAL_PAGES = 8;
const EVAL_PER_CLASS = 250;

const HfRowsSchema = z.object({
  rows: z.array(
    z
      .object({
        row_idx: z.number().int(),
        row: z.object({
          label: z.union([z.literal(0), z.literal(1)]),
          title: z.string(),
          content: z.string(),
        }),
      })
      .transform(({ row_idx, row }): LabeledReview => ({
        id: row_idx,
        title: row.title,
        content: row.content,
        sentiment: row.label === 0 ? 'negative' : 'positive',
      })),
  ),
});

// mulberry32: a seeded PRNG, so every run picks the same pages
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shufflePageOffsets(): number[] {
  const random = createRandom(SEED);
  const offsets = Array.from(
    { length: SPLIT_SIZE / PAGE_SIZE },
    (_, i) => i * PAGE_SIZE,
  );
  for (let i = offsets.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [offsets[i], offsets[j]] = [offsets[j], offsets[i]];
  }
  return offsets;
}

const PAGE_OFFSETS = shufflePageOffsets();

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchPage({
  offset,
  attempt = 1,
}: {
  offset: number;
  attempt?: number;
}): Promise<LabeledReview[]> {
  const params = new URLSearchParams({
    dataset: 'fancyzhx/amazon_polarity',
    config: 'amazon_polarity',
    split: 'test',
    offset: String(offset),
    length: String(PAGE_SIZE),
  });
  const res = await fetch(`${ROWS_URL}?${params}`);

  const retryable = res.status === 429 || res.status >= 500;
  if (retryable && attempt < MAX_ATTEMPTS) {
    await sleep(1000 * attempt);
    return fetchPage({ offset, attempt: attempt + 1 });
  }
  if (!res.ok) {
    throw new Error(
      `HF ${res.status} at offset ${offset}: ${await res.text()}`,
    );
  }

  return HfRowsSchema.parse(await res.json()).rows;
}

// Batches of parallel requests: firing all at once gets 429 from HF
async function fetchPages(offsets: number[]): Promise<LabeledReview[]> {
  const reviews: LabeledReview[] = [];
  for (let i = 0; i < offsets.length; i += PARALLEL_REQUESTS) {
    const batch = offsets.slice(i, i + PARALLEL_REQUESTS);
    const pages = await Promise.all(
      batch.map((offset) => fetchPage({ offset })),
    );
    reviews.push(...pages.flat());
  }
  return reviews;
}

export function getDbReviews(): Promise<LabeledReview[]> {
  return fetchPages(PAGE_OFFSETS.slice(0, DB_PAGES));
}

export async function getEvalReviews(): Promise<LabeledReview[]> {
  const reviews = await fetchPages(
    PAGE_OFFSETS.slice(DB_PAGES, DB_PAGES + EVAL_PAGES),
  );

  const pick = (sentiment: Sentiment) => {
    const picked = reviews
      .filter((review) => review.sentiment === sentiment)
      .slice(0, EVAL_PER_CLASS);
    if (picked.length < EVAL_PER_CLASS) {
      throw new Error(
        `Only ${picked.length} ${sentiment} reviews, raise EVAL_PAGES`,
      );
    }
    return picked;
  };

  return [...pick('negative'), ...pick('positive')].sort((a, b) => a.id - b.id);
}

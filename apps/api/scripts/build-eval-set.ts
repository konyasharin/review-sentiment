import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { getEvalReviews } from './dataset';

const OUT_FILE = join(__dirname, '..', 'eval', 'amazon-500.jsonl');

async function main() {
  const reviews = await getEvalReviews();
  mkdirSync(dirname(OUT_FILE), { recursive: true });
  writeFileSync(
    OUT_FILE,
    reviews.map((review) => JSON.stringify(review)).join('\n') + '\n',
  );
  console.log(`Wrote ${reviews.length} reviews to ${OUT_FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

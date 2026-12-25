import { PrismaClient } from '@prisma/client';

import { getDbReviews } from '../scripts/dataset';

const db = new PrismaClient();

async function main() {
  const reviews = await getDbReviews();
  const data = reviews.map(({ sentiment, ...review }) => ({
    ...review,
    label: sentiment,
  }));
  const { count } = await db.review.createMany({ data, skipDuplicates: true });
  console.log(`Added ${count} of ${data.length} reviews`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => db.$disconnect());

import type { LabeledReview } from '@review-sentiment/contracts';

import { PredictTable } from '@/components';

export default function Home() {
  const testData = [
    {
      id: 1,
      title: 'Great value',
      content: 'Works exactly as described, battery lasts all week.',
      sentiment: 'positive',
    },
    {
      id: 2,
      title: 'Broke fast',
      content: 'Stopped charging after a week, support never answered.',
      sentiment: 'negative',
    },
    {
      id: 3,
      title: 'Mixed feelings',
      content: 'Nice design, but the sound is too quiet.',
      sentiment: 'negative',
    },
    {
      id: 4,
      title: 'Okay for the price',
      content: 'Cheap and does the job, packaging was damaged.',
      sentiment: 'positive',
    },
    {
      id: 5,
      title: 'Love it',
      content: 'Second one I bought, fast delivery and solid build.',
      sentiment: 'positive',
    },
  ] satisfies LabeledReview[];

  return (
    <div className={'flex flex-col gap-16'}>
      <PredictTable data={testData} />
    </div>
  );
}

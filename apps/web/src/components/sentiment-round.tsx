import { FC } from 'react';
import type { Sentiment } from '@review-sentiment/contracts';
import clsx from 'clsx';

type SentimentRoundProps = {
  sentiment: Sentiment;
};

export const SentimentRound: FC<SentimentRoundProps> = props => {
  return (
    <div
      className={clsx('size-4 rounded-full', {
        'bg-red-400': props.sentiment === 'negative',
        'bg-green-400': props.sentiment === 'positive',
      })}
    />
  );
};

import { z } from 'zod';

export const TopicSchema = z
  .enum([
    'content',
    'quality',
    'functionality',
    'price',
    'delivery',
    'service',
    'other',
  ])
  .describe(
    [
      'The single main topic of the review. If several topics fit, pick the one that affects the opinion most.',
      'content: story, writing, music, acting or other creative content of a book, movie, album or game.',
      'quality: materials, build quality, defects, breaking or wearing out.',
      'functionality: whether the product works as promised, ease of use, size, fit or compatibility.',
      'price: cost or value for money.',
      'delivery: shipping time, packaging, missing or wrong item received.',
      'service: seller, customer support, returns or warranty.',
      'other: none of the topics above fits.',
    ].join('\n'),
  );

export type Topic = z.infer<typeof TopicSchema>;

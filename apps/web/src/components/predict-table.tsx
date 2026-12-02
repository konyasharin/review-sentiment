import { FC } from 'react';
import {
  Table,
  TableTbody,
  TableTd,
  TableTh,
  TableThead,
  TableTr,
  Text,
} from '@mantine/core';
import type { LabeledReview } from '@review-sentiment/contracts';

import { SENTIMENT_LABELS } from '@/constants';

import { SentimentRound } from './sentiment-round';

type PredictTableProps = {
  data: LabeledReview[];
};

export const PredictTable: FC<PredictTableProps> = props => {
  const rows = props.data.map(item => (
    <TableTr key={item.id}>
      <TableTd>{item.id}</TableTd>
      <TableTd>
        <Text fw={600}>{item.title}</Text>
        <Text>{item.content}</Text>
      </TableTd>
      <TableTd>
        <div className={'flex items-center gap-2'}>
          <SentimentRound sentiment={item.sentiment} />
          <Text>{SENTIMENT_LABELS[item.sentiment]}</Text>
        </div>
      </TableTd>
    </TableTr>
  ));

  return (
    <Table withTableBorder withColumnBorders withRowBorders striped>
      <TableThead>
        <TableTr>
          <TableTh>id</TableTh>
          <TableTh>Отзыв</TableTh>
          <TableTh>Тональность</TableTh>
        </TableTr>
      </TableThead>
      <TableTbody>{rows}</TableTbody>
    </Table>
  );
};

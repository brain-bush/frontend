import type { ContestCardProps } from './contestCard.types';
import { Flex } from 'antd';
import { ContestTitle } from '@/entities/contest';
import { getFormattedDateTime } from '@/shared/lib';
import { ContestEnterBtn } from '../contestEnterBtn';
import { ContestStatus } from '../contestStatus';
import Paragraph from 'antd/es/typography/Paragraph';
import Text from 'antd/es/typography/Text';
import styles from './contestCard.module.scss';

export const ContestCard = ({ contest }: ContestCardProps) => {
  const { contestId, name, description, status, start, end, isUserRegistered } =
    contest;

  const contestStartStr = getFormattedDateTime(new Date(start));

  return (
    <Flex
      component="article"
      gap="large"
      align="center"
      justify="space-between"
      className={styles.container}>
      <Flex vertical gap="middle">
        <Flex vertical gap="small">
          <ContestTitle name={name} contestId={contestId} level={5} />
          <Paragraph type="secondary" className={styles.description}>
            {description}
          </Paragraph>
        </Flex>
        <Text>{contestStartStr}</Text>
      </Flex>
      <Flex gap="large" align="center">
        <ContestStatus
          status={status}
          contestStart={new Date(start)}
          contestEnd={new Date(end)}
        />
        <ContestEnterBtn
          status={status}
          isUserRegistered={isUserRegistered}
          contestId={contestId}
          contestName={name}
        />
      </Flex>
    </Flex>
  );
};

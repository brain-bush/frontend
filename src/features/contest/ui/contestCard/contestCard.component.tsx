import type { ContestCardProps } from './contestCard.types';
import { Flex } from 'antd';
import { ContestTitle } from '@/entities/contest';
import { getFormattedDateTime } from '@/shared/lib';
import { ContestEnterBtn } from '../contestEnterBtn';
import { ContestStatus } from '../contestStatus';
import Paragraph from 'antd/es/typography/Paragraph';
import Text from 'antd/es/typography/Text';
import styles from './contestCard.module.scss';

export const ContestCard = ({
  contest,
  cardType = 'description',
}: ContestCardProps) => {
  const { contestId, name, description, status, start, end, isUserRegistered } =
    contest;

  const contestStartStr = getFormattedDateTime(new Date(start));

  return (
    <Flex component="article" gap="large" className={styles.container}>
      {cardType === 'image' && <div className={styles.mockImage} />}

      <Flex
        gap="large"
        align="center"
        justify="space-between"
        style={{ flexGrow: 1, height: 'min-content' }}>
        <Flex vertical gap={cardType === 'description' ? 'middle' : 4}>
          <Flex vertical gap="small">
            <ContestTitle name={name} contestId={contestId} level={5} />
            {cardType === 'description' && (
              <Paragraph type="secondary" className={styles.description}>
                {description}
              </Paragraph>
            )}
          </Flex>
          <Text className={cardType === 'image' ? styles.coloredText : ''}>
            {contestStartStr}
          </Text>
        </Flex>
        <Flex gap="large" align="center">
          {cardType === 'description' && (
            <ContestStatus
              status={status}
              contestStart={new Date(start)}
              contestEnd={new Date(end)}
            />
          )}
          <ContestEnterBtn
            status={status}
            isUserRegistered={isUserRegistered}
            contestId={contestId}
            contestName={name}
          />
        </Flex>
      </Flex>
    </Flex>
  );
};

'use client';

import type { TableColumnsType } from 'antd';
import type { ContestMonitorTableFixedData } from '../types';
import { Avatar, Flex } from 'antd';
import { CenteredCell } from '@/shared/ui';
import {
  useGetContestMonitorQuery,
  useContestParams,
  useGetContestQuery,
} from '@/entities/contest';
import { getFormattedProblemSolutionTime } from '@/entities/problem';
import { UserOutlined } from '@ant-design/icons';
import Text from 'antd/es/typography/Text';

export const useContestMonitorTable = () => {
  const { contestId } = useContestParams();

  const { data: monitor } = useGetContestMonitorQuery(contestId);
  const { data: contest } = useGetContestQuery(contestId);

  if (!monitor || !contest) {
    return null;
  }

  const { users, problemsSummary } = monitor;

  const fixedColumns: TableColumnsType<ContestMonitorTableFixedData> = [
    {
      title: '',
      dataIndex: 'userIndex',
      fixed: true,
      width: 56,
      render(index) {
        return (
          <CenteredCell>
            <Text>{index}</Text>
          </CenteredCell>
        );
      },
    },
    {
      title: (
        <CenteredCell>
          <Text type="secondary" style={{ fontWeight: '400' }}>
            Положение участников
          </Text>
        </CenteredCell>
      ),
      dataIndex: 'nickname',
      fixed: true,
      width: 237,
      render(nickname, data) {
        return (
          <Flex align="center" gap="small">
            <Avatar icon={<UserOutlined />} src={data.avatar || null}></Avatar>
            <Text>{nickname}</Text>
          </Flex>
        );
      },
    },
  ];

  // Pushing problems columns
  problemsSummary.forEach((problemSummary) => {
    const level = problemSummary.level;

    fixedColumns.push({
      title: (
        <CenteredCell>
          <Text type="secondary" style={{ fontWeight: '400' }}>
            {level}
          </Text>
        </CenteredCell>
      ),
      dataIndex: `problem${level}`,
      width: 150,
    });
  });

  // Pushing last 2 columns (score and penalty)
  fixedColumns.push({
    title: (
      <Text type="secondary" style={{ fontWeight: '400' }}>
        Очки
      </Text>
    ),
    align: 'center',
    dataIndex: 'score',
    width: 90,
    render(_, data) {
      return (
        <CenteredCell>
          <Text>{data.totalScore}</Text>
        </CenteredCell>
      );
    },
  });
  fixedColumns.push({
    title: (
      <Text type="secondary" style={{ fontWeight: '400' }}>
        Штраф
      </Text>
    ),
    align: 'center',
    dataIndex: 'penalty',
    width: 90,
    render() {
      return (
        <CenteredCell>
          <Text>{'-'}</Text>
        </CenteredCell>
      );
    },
  });

  // Data for solutions (rows)
  const fixedDataSource = users.map(
    ({ nickname, avatar, problems, totalScore }, i) => ({
      key: i,
      userIndex: i + 1,
      nickname,
      avatar,
      totalScore,
      ...Object.fromEntries(
        problems.map(({ level, score, solutionDate }) => {
          const solutionTime = getFormattedProblemSolutionTime(
            new Date(contest.start),
            new Date(solutionDate)
          );

          return [
            `problem${level}`,
            <Flex
              vertical
              justify="center"
              align="center"
              key={`problem${level}`}>
              <Text>{score}</Text>
              <Text type="secondary">{solutionTime}</Text>
            </Flex>,
          ];
        })
      ),
    })
  );

  return {
    columns: fixedColumns,
    dataSource: fixedDataSource,
    problemsSummary,
  };
};

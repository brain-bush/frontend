'use client';

import { Avatar, Flex, Table } from 'antd';
import styles from './contestMonitor.module.scss';
import { useGetContestMonitorQuery } from '@/entities/contest';
import { useContestParams } from '@/entities/contest/hooks/useContestParams';
import type { UppercaseLetter } from '@/shared/types';
import type { TableColumnsType } from 'antd';

interface FixedDataType {
  key: React.Key;
  nickname: string;
  avatar: string;
}

export const ContestMonitor = () => {
  const { contestId } = useContestParams();

  const { data: table } = useGetContestMonitorQuery(contestId);

  if (!table) {
    return null;
  }

  const fixedColumns: TableColumnsType<FixedDataType> = [
    {
      title: '',
      dataIndex: 'userIndex',
      fixed: true,
      width: 56,
    },
    {
      title: 'Положение участников',
      dataIndex: 'nickname',
      fixed: true,
      width: 237,
      render(nickname, data) {
        return (
          <Flex align="center" gap={8}>
            <Avatar src={data.avatar}></Avatar>
            <div>{nickname}</div>
          </Flex>
        );
      },
    },
  ];

  const tasksList = new Set<UppercaseLetter>();

  for (const user of table) {
    for (const problem of user.problems) {
      tasksList.add(problem.level);
    }
  }

  // Подсчёт сколько человек решило задачу
  const countAmountOfSolved = (letter: UppercaseLetter) => {
    let sum = 0;
    for (const user of table) {
      for (const problem of user.problems) {
        if (problem.level === letter) {
          sum++;
          break;
        }
      }
    }
    return sum;
  };

  // Сортировака по букавам
  const sortedTaskList = [...tasksList].sort();

  // Добавление букв заданий как столбцов
  sortedTaskList.forEach((taskLetter) => {
    fixedColumns.push({
      title: (
        <Flex
          className={styles.taskColumns}
          justify="space-around"
          align="center">
          <div>{taskLetter}</div>
          <div>
            {countAmountOfSolved(taskLetter)}/{table.length}
          </div>
        </Flex>
      ),
      dataIndex: `${taskLetter}task`,
      width: 150,
    });
  });

  function formatTime(isoDateString: string): string {
    const date = new Date(isoDateString);
    const hours = date.getHours();
    const minutes = date.getMinutes();

    // Format minutes to always have 2 digits (e.g., '05' instead of '5')
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

    return `${hours}:${formattedMinutes}`;
  }

  // Заполнение ячеек данными о решениях
  const fixedDataSource = table.map(({ nickname, avatar, problems }, i) => ({
    key: i,
    userIndex: i + 1,
    nickname,
    avatar,
    ...Object.fromEntries(
      problems.map(({ level, value, solutionDate }) => {
        return [
          `${level}task`,
          <Flex vertical justify="center" align="center" key={level}>
            <div>{value}</div>
            <div className={styles.resolveTime}>{formatTime(solutionDate)}</div>
          </Flex>,
        ];
      })
    ),
  }));

  fixedColumns.push({ title: 'Очки', dataIndex: 'score', width: 90 });
  fixedColumns.push({ title: 'Штраф', dataIndex: 'penalty', width: 90 });

  return (
    <div className={styles.container}>
      <Flex vertical gap="small">
        <Table<FixedDataType>
          className={styles.customTable}
          columns={fixedColumns}
          dataSource={fixedDataSource}
          pagination={false}
          scroll={{ x: 'max-content', y: 750 }}
          bordered
          summary={() => (
            <Table.Summary fixed>
              <Table.Summary.Row>
                <Table.Summary.Cell index={0}></Table.Summary.Cell>
                <Table.Summary.Cell index={1}>
                  <div>Количество решивших</div>
                  <div className={styles.attemptersCount}>
                    Количество попытавшихся
                  </div>
                </Table.Summary.Cell>
                {/* Последняя строка */}
                {sortedTaskList.map((item) => (
                  <Table.Summary.Cell index={item.indexOf(item)} key={item}>
                    <Flex vertical>
                      <div>{`${countAmountOfSolved(item)}`}</div>
                      <div
                        className={
                          styles.attemptersCount
                        }>{`${table.length}`}</div>
                    </Flex>
                  </Table.Summary.Cell>
                ))}
                <Table.Summary.Cell index={98}></Table.Summary.Cell>
                <Table.Summary.Cell index={99}></Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </Flex>
    </div>
  );
};

'use client';

import { Avatar, ConfigProvider, Flex, Table, TableColumnsType } from 'antd';
import styles from './contestMonitor.module.scss';
import { useGetContestMonitorQuery } from '@/entities/contest';
import { useContestParams } from '@/entities/contest/hooks/useContestParams';
import { UppercaseLetter } from '@/shared/types';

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
      width: 55,
    },
    {
      title: 'Положение участников',
      dataIndex: 'nickname',
      fixed: true,
      width: 237,
      render(nickname, data) {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: '8px',
              alignItems: 'center',
            }}>
            <Avatar src={data.avatar}></Avatar>
            <div>{nickname}</div>
          </div>
        );
      },
    },
  ];

  let tasksList = new Set<UppercaseLetter>();

  for (let user of table) {
    for (let problem of user.problems) {
      tasksList.add(problem.level);
    }
  }

  // Сортировака по букавам
  const sortedTaskList = [...tasksList].sort();
  console.log(sortedTaskList);
  // Добавление несуществующих букв заданий
  sortedTaskList.forEach((taskLetter) => {
    fixedColumns.push({
      title: taskLetter,
      dataIndex: `${taskLetter}task`,
      width: 69,
    });
  });

  console.log(table);
  const countAmountOfSolved = (letter: UppercaseLetter) => {
    let sum = 0;
    for (let user of table) {
      for (let problem of user.problems) {
        if (problem.level === letter) {
          sum++;
          break;
        }
      }
    }
    return sum;
  };

  // Заполнение ячеек данными о решениях
  const fixedDataSource = table.map(({ nickname, avatar, problems }, i) => ({
    key: i,
    userIndex: i + 1,
    nickname,
    avatar,
    ...Object.fromEntries(
      problems.map(({ level, value, solutionDate }) => {
        return [`${level}task`, value];
      })
    ),
  }));

  fixedColumns.push({ title: 'Очки', dataIndex: 'score', width: 90 });
  fixedColumns.push({ title: 'Штраф', dataIndex: 'penalty', width: 90 });

  return (
    <div style={{ padding: '24px' }}>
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
                  <div>Количество попытавшихся</div>
                </Table.Summary.Cell>
                {/* Последняя строка */}
                {sortedTaskList.map((item) => (
                  <Table.Summary.Cell index={item.indexOf(item)}>
                    <Flex vertical>
                      <div>{`${countAmountOfSolved(item)}`}</div>
                      <div>{`${table.length}`}</div>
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

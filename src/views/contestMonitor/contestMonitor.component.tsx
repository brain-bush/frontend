'use client';

import { GeneralLayout } from '@/shared/ui';
import { Avatar, Flex, Table, TableColumnsType } from 'antd';
import styles from './contestMonitor.module.scss';
import { useGetContestMonitorQuery } from '@/entities/contest';
import { useContestParams } from '@/entities/contest/hooks/useContestParams';
import { url } from 'inspector';
import { UppercaseLetter } from '@/shared/types';
import { uppercaseLetters } from '@/shared/constants';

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

  for (let item of table) {
    console.log(item);
  }

  const fixedColumns: TableColumnsType<FixedDataType> = [
    {
      title: '',
      dataIndex: 'userIndex',
      fixed: true,
      width: 55,
    },
    {
      title: 'Имя пользователя',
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

  for (let task in tasksList) {
    fixedColumns.push({ title: task, dataIndex: `${task}task`, width: 69 });
  }

  const sortedTaskList = [...tasksList].sort();
  sortedTaskList.forEach((element) => {
    fixedColumns.push({
      title: element,
      dataIndex: `${element}task`,
      width: 69,
    });
  });

  const fixedDataSource = table.map<FixedDataType>((_, i) => ({
    key: i,
    userIndex: i + 1,
    nickname: _.nickname,
    avatar: _.avatar,
    // Atask: _.problems[i].level,
  }));

  return (
    <GeneralLayout>
      <Flex vertical gap="small">
        <Table<FixedDataType>
          className={styles.customTable}
          columns={fixedColumns}
          dataSource={fixedDataSource}
          pagination={false}
          scroll={{ x: 100, y: 750 }}
          bordered
          summary={() => (
            <Table.Summary fixed>
              <Table.Summary.Row>
                <Table.Summary.Cell index={0}></Table.Summary.Cell>
                <Table.Summary.Cell index={1}>
                  This is a summary content
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </Flex>
    </GeneralLayout>
  );
};

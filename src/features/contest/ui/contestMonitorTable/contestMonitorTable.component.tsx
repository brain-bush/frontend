'use client';

import type { ContestMonitorTableFixedData } from './types';
import { Table } from 'antd';
import { useContestMonitorTable } from './hooks';
import { ContestMonitorTableSummaryRow } from './ui';

export const ContestMonitorTable = () => {
  const monitorTable = useContestMonitorTable();

  if (!monitorTable) {
    return null;
  }

  const { columns, dataSource, problemsSummary } = monitorTable;

  return (
    <Table<ContestMonitorTableFixedData>
      columns={columns}
      dataSource={dataSource}
      pagination={false}
      scroll={{
        x: 'max-content',
        y: 'calc(100dvh - 32px - 102px - 12px - 12px - 16px - 60px - 48px - 134px)',
      }}
      bordered
      summary={() => (
        <Table.Summary fixed>
          <ContestMonitorTableSummaryRow problemsSummary={problemsSummary} />
        </Table.Summary>
      )}
    />
  );
};

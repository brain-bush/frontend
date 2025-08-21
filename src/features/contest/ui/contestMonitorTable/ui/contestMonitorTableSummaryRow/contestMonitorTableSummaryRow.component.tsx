'use client';

import type { ContestMonitorTableSummaryRowProps } from './contestMonitorTableSummaryRow.types';
import { Flex, Table } from 'antd';
import Text from 'antd/es/typography/Text';
import styles from './contestMonitorTableSummaryRow.module.scss';

export const ContestMonitorTableSummaryRow = ({
  problemsSummary,
}: ContestMonitorTableSummaryRowProps) => {
  return (
    <Table.Summary.Row className={styles.summaryRow}>
      {/* First empty cell */}
      <Table.Summary.Cell index={0} />
      {/* First empty cell */}

      <Table.Summary.Cell index={1}>
        <Flex vertical>
          <Text>Количество решивших</Text>
          <Text type="secondary">Количество попытавшихся</Text>
        </Flex>
      </Table.Summary.Cell>

      {problemsSummary.map((problemSummary, index) => (
        <Table.Summary.Cell
          index={index + 2}
          key={`problemSummary${problemSummary.level}`}>
          <Flex vertical justify="center" align="center">
            <Text>{problemSummary.solvers}</Text>
            <Text type="secondary">{problemSummary.attempters}</Text>
          </Flex>
        </Table.Summary.Cell>
      ))}

      {/* Last 2 empty cells */}
      <Table.Summary.Cell index={998} />
      <Table.Summary.Cell index={999} />
      {/* Last 2 empty cells */}
    </Table.Summary.Row>
  );
};

import type { ProblemSolutionProps } from './problemSolution.types';
import { Flex } from 'antd';
import { DownOutlined, MinusOutlined } from '@ant-design/icons';
import { cn } from '@/shared/lib';
import { getFormattedSolutionDate } from './lib';
import { SOLUTION_CHECK_RESULT_MESSAGES } from '@/entities/problem';
import { CheckResultIcon } from './ui/checkResultIcon/checkResultIcon.component';
import Text from 'antd/es/typography/Text';
import styles from './problemSolution.module.scss';

export const ProblemSolution = ({ solution }: ProblemSolutionProps) => {
  const date = getFormattedSolutionDate(new Date(solution.date));

  const message = SOLUTION_CHECK_RESULT_MESSAGES[solution.checkResult];

  return (
    <Flex align="center" justify="space-between" className={styles.container}>
      <Flex align="center">
        <div className={cn(styles.element, styles.iconWrapper)}>
          <CheckResultIcon checkResult={solution.checkResult} />
        </div>
        <Flex justify="center" className={styles.checkResult}>
          {solution.checkResult === 'checking' ? (
            <MinusOutlined className={styles.loading} />
          ) : (
            <Text className={styles.checkResultText}>
              {solution.checkResult}
            </Text>
          )}
        </Flex>
        <Text className={cn(styles.message, styles.element)}>{message}</Text>
      </Flex>
      <Flex align="center">
        <Text className={cn(styles.date, styles.element)}>{date}</Text>
        <DownOutlined className={styles.element} />
      </Flex>
    </Flex>
  );
};

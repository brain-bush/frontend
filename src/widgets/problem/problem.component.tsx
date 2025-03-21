import type { ProblemProps } from './problem.types';
import { Splitter } from 'antd';
import { ProblemTabsPanel, ProblemCodePanel } from './ui';
import { cn } from '@/shared/lib';
import Panel from 'antd/lib/splitter/Panel';
import styles from './problem.module.scss';

export const Problem = ({ className }: ProblemProps) => {
  return (
    <Splitter className={cn(styles.container, className)}>
      <Panel min="30%">
        <ProblemTabsPanel />
      </Panel>
      <Panel min="30%">
        <ProblemCodePanel />
      </Panel>
    </Splitter>
  );
};

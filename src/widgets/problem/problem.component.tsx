import type { ProblemProps } from './problem.types';
import { Splitter } from 'antd';
import Panel from 'antd/lib/splitter/Panel';
import { ProblemTabsPanel } from './ui/problemTabsPanel/problemTabsPanel';
import { ProblemCodePanel } from './ui/problemCodePanel/problemCodePanel';

export const Problem = ({ className }: ProblemProps) => {
  return (
    <Splitter style={{ gap: '8px' }} className={className}>
      <Panel min="30%">
        <ProblemTabsPanel />
      </Panel>
      <Panel min="30%">
        <ProblemCodePanel />
      </Panel>
    </Splitter>
  );
};

import type { ProblemProps } from './problem.types';
import { Splitter } from 'antd';
import Panel from 'antd/lib/splitter/Panel';

export const Problem = ({ className }: ProblemProps) => {
  return (
    <Splitter style={{ gap: '8px' }} className={className}>
      <Panel min="30%">
        <div
          style={{
            height: '100%',
            background: '#fff',
            borderRadius: '8px',
          }}></div>
      </Panel>
      <Panel min="30%"></Panel>
    </Splitter>
  );
};

'use client';

import type { ProblemProps } from './problem.types';
import { Splitter } from 'antd';
import Panel from 'antd/lib/splitter/Panel';
import { useState } from 'react';
import type { MenuProps } from 'antd/lib';
import { ProblemTabsPanel } from './ui/problemTabsPanel/problemTabsPanel';
import { ProblemCodePanel } from './problemCodePanel/problemCodePanel';

export const Problem = ({ className }: ProblemProps) => {
  const [language, setLanguage] = useState('JavaScript');

  const handleDropdownClick: MenuProps['onClick'] = (e) => {
    setLanguage(e.key);
    console.log('click', e);
  };

  return (
    <Splitter style={{ gap: '8px' }} className={className}>
      <Panel min="30%">
        <ProblemTabsPanel />
      </Panel>
      <Panel min="30%">
        <ProblemCodePanel
          handleDropdownClick={handleDropdownClick}
          language={language}
        />
      </Panel>
    </Splitter>
  );
};

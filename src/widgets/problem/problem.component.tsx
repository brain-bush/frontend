import type { ProblemProps } from './problem.types';
import { Button, Splitter, Tabs } from 'antd';
import Panel from 'antd/lib/splitter/Panel';
import { LanguageDropdown } from './ui/LanguageDropdown';
import { PaperClipOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { tabsItems } from './ui/TabSelect/items';
import { useState } from 'react';
import type { MenuProps } from 'antd/lib';
import { CodeEditor } from '@/shared/ui/codeEditor';

export const Problem = ({ className }: ProblemProps) => {
  const [lang, setLang] = useState('JavaScript');

  const handleDropdownClick: MenuProps['onClick'] = (e) => {
    setLang(e.key);
    console.log('click', e);
  };

  return (
    <Splitter style={{ gap: '8px' }} className={className}>
      <Panel min="30%">
        <div
          style={{
            height: '100%',
            background: '#fff',
            borderRadius: '8px',
          }}>
          <Tabs
            defaultActiveKey="1"
            type="card"
            style={{ marginBottom: 32 }}
            items={tabsItems}
          />
        </div>
      </Panel>
      <Panel min="30%">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            background: '#fff',
            borderRadius: '8px',
            padding: '1em',
            gap: '1em',
          }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
            }}>
            <LanguageDropdown
              language={lang}
              clickHandler={handleDropdownClick}></LanguageDropdown>
            <Button type="dashed" icon={<QuestionCircleOutlined />}>
              Задать вопрос
            </Button>
          </div>
          <div style={{ height: '100%' }}>
            <CodeEditor
              width="100%"
              heigth="80%"
              language={lang.toLowerCase()}></CodeEditor>
          </div>
          <div
            style={{
              display: 'flex',
              height: '7%',
              justifyContent: 'flex-end',
              gap: '1em',
            }}>
            <Button icon={<PaperClipOutlined />}></Button>
            <Button
              color="default"
              variant="solid"
              style={{ backgroundColor: '#555555' }}>
              Отправить
            </Button>
          </div>
        </div>
      </Panel>
    </Splitter>
  );
};

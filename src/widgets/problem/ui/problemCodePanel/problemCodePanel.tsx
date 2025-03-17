'use client';

import { Button, Flex } from 'antd';
import { LanguageDropdown } from '../languageDropdown';
import { PaperClipOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { CodeEditor } from '@/shared/ui/codeEditor';
import styles from './problemCodePanel.module.scss';
import { useState } from 'react';
import type { MenuProps } from 'antd/lib';

export const ProblemCodePanel = () => {
  const [language, setLanguage] = useState('JavaScript');

  const handleDropdownClick: MenuProps['onClick'] = (event) => {
    setLanguage(event.key);
    console.log('click', event);
  };

  return (
    <div className={styles.container}>
      <Flex justify="space-between">
        <LanguageDropdown
          language={language}
          onClick={handleDropdownClick}></LanguageDropdown>
        <Button type="dashed" icon={<QuestionCircleOutlined />}>
          Задать вопрос
        </Button>
      </Flex>

      <div style={{ height: '100%' }}>
        <CodeEditor
          width="100%"
          height="80%"
          language={language.toLowerCase()}></CodeEditor>
      </div>
      <Flex justify="flex-end" gap={'5px'} style={{ height: '7%' }}>
        <Button icon={<PaperClipOutlined />}></Button>
        <Button
          color="default"
          variant="solid"
          style={{ backgroundColor: '#555555' }}>
          Отправить
        </Button>
      </Flex>
    </div>
  );
};

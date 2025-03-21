'use client';

import type { MenuProps } from 'antd/lib';
import { useState } from 'react';
import { Button, Flex } from 'antd';
import { PaperClipOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { LanguageDropdown } from '../languageDropdown';
import { CodeEditor } from '@/shared/ui';
import { SendCodeBtnConfigProvider } from './problemCodePanel.providers';
import styles from './problemCodePanel.module.scss';

export const ProblemCodePanel = () => {
  const [language, setLanguage] = useState('JavaScript');

  const handleDropdownClick: MenuProps['onClick'] = (event) => {
    setLanguage(event.key);
    console.log('click', event);
  };

  return (
    <Flex gap="small" vertical className={styles.container}>
      <Flex justify="space-between">
        <LanguageDropdown
          language={language}
          onClick={handleDropdownClick}></LanguageDropdown>
        <Button icon={<QuestionCircleOutlined />}>Задать вопрос</Button>
      </Flex>
      <div className={styles.codeContainer}>
        <CodeEditor
          width="100%"
          height="93%"
          language={language.toLowerCase()}
        />
      </div>
      <Flex justify="flex-end" gap={'small'} className={styles.bottomContainer}>
        <Button icon={<PaperClipOutlined />} size="large" />
        <SendCodeBtnConfigProvider>
          <Button size="large">Отправить</Button>
        </SendCodeBtnConfigProvider>
      </Flex>
    </Flex>
  );
};

'use client';

import { useState } from 'react';
import { Button, Flex } from 'antd';
import { PaperClipOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd/lib';
import { LanguageDropdown } from '../languageDropdown';
import { CodeEditor } from '@/shared/ui/codeEditor';
import styles from './problemCodePanel.module.scss';
import { ProblemCodePanelConfigProvider } from '.';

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

      <div className={styles.codeContainer}>
        <CodeEditor
          width="100%"
          height="80%"
          language={language.toLowerCase()}></CodeEditor>
      </div>
      <Flex justify="flex-end" gap={'5px'} className={styles.bottomContainer}>
        <Button icon={<PaperClipOutlined />}></Button>
        <ProblemCodePanelConfigProvider>
          <Button color="primary" variant="solid">
            Отправить
          </Button>
        </ProblemCodePanelConfigProvider>
      </Flex>
    </div>
  );
};

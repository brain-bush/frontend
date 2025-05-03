'use client';

import type { MenuProps } from 'antd/lib';
import type { LanguageId } from '@/entities/problem';
import type { EditorProps } from '@monaco-editor/react';
import {
  DEFAULT_LANGUAGE_ID,
  LANGUAGES,
  useCheckProblemSolution,
  useProblem,
} from '@/entities/problem';
import { useEffect, useState } from 'react';
import { Button, Flex } from 'antd';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { LanguageDropdown } from '@/entities/problem';
import { CodeEditor } from '@/shared/ui';
import { SendCodeBtnConfigProvider } from './problemCodePanel.providers';
import { ProblemSendSolutionFileBtn } from '@/features/problemSendSolutionFile';
import styles from './problemCodePanel.module.scss';
import { useSendProblemSolutionNotification } from '../../hooks';

import { unstableSetRender } from 'antd';
import { createRoot } from 'react-dom/client';

unstableSetRender((node, container) => {
  container._reactRoot ||= createRoot(container);
  const root = container._reactRoot;
  root.render(node);
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    root.unmount();
  };
});

export const ProblemCodePanel = () => {
  const { data: problem, isLoading: isProblemLoading } = useProblem();

  const [languageId, setLanguageId] = useState<LanguageId>(DEFAULT_LANGUAGE_ID);
  const [code, setCode] = useState<string>('');

  const { checkProblemSolution } = useCheckProblemSolution(code, languageId);

  const { contextHolder, openNotification } =
    useSendProblemSolutionNotification();

  useEffect(() => {
    if (problem) {
      setCode(problem.defaultCode.code);
      setLanguageId(problem.defaultCode.languageId);
    }
  }, [problem]);

  const handleSelectLanguage: MenuProps['onClick'] = (event) => {
    setLanguageId(Number(event.key) as LanguageId);
  };

  const handleChangeCode: EditorProps['onChange'] = (event) => {
    if (event !== undefined) {
      setCode(event);
    }
  };

  const handleCheckProblemSolution = () => {
    checkProblemSolution();
    openNotification();
  };

  return (
    <>
      {contextHolder}
      <Flex gap="small" vertical className={styles.container}>
        <Flex justify="space-between">
          <LanguageDropdown
            isLoading={isProblemLoading}
            selectedLanguage={languageId}
            languages={problem?.acceptedLanguages || []}
            onClick={handleSelectLanguage}
          />
          <Button icon={<QuestionCircleOutlined />}>Задать вопрос</Button>
        </Flex>
        <div className={styles.codeContainer}>
          <CodeEditor
            width="100%"
            height="93%"
            onChange={handleChangeCode}
            language={LANGUAGES[languageId].monacoName}
            value={code}
          />
        </div>
        <Flex
          justify="flex-end"
          gap={'small'}
          className={styles.bottomContainer}>
          <ProblemSendSolutionFileBtn onSendSolution={openNotification} />
          <SendCodeBtnConfigProvider>
            <Button
              size="large"
              disabled={!code}
              onClick={handleCheckProblemSolution}>
              Отправить
            </Button>
          </SendCodeBtnConfigProvider>
        </Flex>
      </Flex>
    </>
  );
};

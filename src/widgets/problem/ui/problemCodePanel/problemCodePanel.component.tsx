'use client';

import type { MenuProps } from 'antd/lib';
import type {
  CheckProblemSolutionRequest,
  LanguageId,
} from '@/entities/problem';
import {
  checkProblemSolutionMutation,
  DEFAULT_LANGUAGE_ID,
  LANGUAGES,
  useGetProblemQuery,
  useProblemParams,
} from '@/entities/problem';
import type { EditorProps } from '@monaco-editor/react';
import { useCallback, useEffect, useState } from 'react';
import { Button, Flex } from 'antd';
import { PaperClipOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { LanguageDropdown } from '@/entities/problem';
import { CodeEditor } from '@/shared/ui';
import { SendCodeBtnConfigProvider } from './problemCodePanel.providers';
import { useAppDispatch } from '@/shared/model';
import styles from './problemCodePanel.module.scss';

export const ProblemCodePanel = () => {
  const dispatch = useAppDispatch();

  const { contestId, problemLevel } = useProblemParams();

  const { data: problem, isLoading: isProblemLoading } = useGetProblemQuery({
    contestId: contestId,
    problemLevel,
  });

  const [languageId, setLanguageId] = useState<LanguageId>(DEFAULT_LANGUAGE_ID);
  const [code, setCode] = useState<string>('');

  const handleCheckCode = useCallback((): void => {
    const request: CheckProblemSolutionRequest = {
      contestId: contestId,
      problemLevel,
      code,
      languageId,
      date: new Date().toISOString(),
    };
    console.log(request);

    dispatch(checkProblemSolutionMutation(request));
  }, [dispatch, code, languageId, contestId, problemLevel]);

  useEffect(() => {
    if (problem) {
      setCode(problem.defaultCode.code);
      setLanguageId(problem.defaultCode.languageId);
    }
  }, [problem]);

  const handleDropdownClick: MenuProps['onClick'] = (event) => {
    setLanguageId(Number(event.key) as LanguageId);
  };

  const handleChangeCode: EditorProps['onChange'] = (event) => {
    if (event) {
      setCode(event);
    }
  };

  if (!problem) {
    return null;
  }

  return (
    <Flex gap="small" vertical className={styles.container}>
      <Flex justify="space-between">
        <LanguageDropdown
          isLoading={isProblemLoading}
          selectedLanguage={languageId}
          languages={problem.acceptedLanguages}
          onClick={handleDropdownClick}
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
      <Flex justify="flex-end" gap={'small'} className={styles.bottomContainer}>
        <Button icon={<PaperClipOutlined />} size="large" />
        <SendCodeBtnConfigProvider>
          <Button size="large" onClick={handleCheckCode}>
            Отправить
          </Button>
        </SendCodeBtnConfigProvider>
      </Flex>
    </Flex>
  );
};

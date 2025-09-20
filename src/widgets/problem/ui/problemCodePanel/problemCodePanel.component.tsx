'use client';

import type { MenuProps } from 'antd/lib';
import type { LanguageId } from '@/entities/problem';
import type { EditorProps } from '@monaco-editor/react';
import {
  DEFAULT_LANGUAGE_ID,
  getDefaultCodeByLanguage,
  LANGUAGES,
  PROBLEM_LOCAL_STORAGE_KEYS,
  useProblem,
  useProblemParams,
} from '@/entities/problem';
import { useEffect, useState } from 'react';
import { Button, Flex } from 'antd';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { LanguageDropdown } from '@/entities/problem';
import { CodeEditor } from '@/shared/ui';
import {
  ProblemSendSolutionBtn,
  ProblemSendSolutionFileBtn,
} from '@/features/problem';
import { ROUTER_PATHS } from '@/shared/constants';
import { storageService } from '@/shared/lib';
import type { StorageEditorSettings } from '@/entities/problem/types';
import styles from './problemCodePanel.module.scss';
import Link from 'next/link';

export const ProblemCodePanel = () => {
  const { data: problem, isLoading: isProblemLoading } = useProblem();

  const { contestId } = useProblemParams();

  const [languageId, setLanguageId] = useState<LanguageId>(DEFAULT_LANGUAGE_ID);
  const [code, setCode] = useState<string>('');
  const [isCodeChanged, setIsCodeChanged] = useState<boolean>(false);

  useEffect(() => {
    if (problem) {
      const storageEditorSettings = storageService.get(
        EDITOR_SETTINGS_KEY
      ) as StorageEditorSettings | null;

      if (storageEditorSettings) {
        setCode(storageEditorSettings.code);
        setLanguageId(storageEditorSettings.languageId);
        setIsCodeChanged(true);
      } else {
        const defaultCode = getDefaultCodeByLanguage(
          problem.languages,
          problem.defaultLanguage
        );

        setCode(defaultCode);
        setLanguageId(problem.defaultLanguage);
      }
    }
  }, [problem]);

  if (!problem) {
    return null;
  }

  const EDITOR_SETTINGS_KEY = PROBLEM_LOCAL_STORAGE_KEYS.EDITOR_SETTINGS(
    problem.contestId.toString(),
    problem.level
  );

  const updateEditorSettingsLS = (code: string, languageId: LanguageId) => {
    storageService.set(EDITOR_SETTINGS_KEY, {
      code,
      languageId,
    });
  };

  const handleSelectLanguage: MenuProps['onClick'] = (event) => {
    const targetLanguageId = Number(event.key) as LanguageId;

    setLanguageId(targetLanguageId);

    if (!isCodeChanged) {
      const defaultCode = getDefaultCodeByLanguage(
        problem.languages,
        targetLanguageId
      );

      setCode(defaultCode);
    } else {
      updateEditorSettingsLS(code, targetLanguageId);
    }
  };

  const handleChangeCode: EditorProps['onChange'] = (event) => {
    if (event !== undefined) {
      setCode(event);
      updateEditorSettingsLS(event, languageId);
      setIsCodeChanged(true);
    }
  };

  return (
    <Flex gap="small" vertical className={styles.container}>
      <Flex justify="space-between">
        <LanguageDropdown
          isLoading={isProblemLoading}
          selectedLanguage={languageId}
          languages={problem?.languages.map((item) => item.id) || []}
          onClick={handleSelectLanguage}
        />
        <Link
          href={
            ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.INDEX(contestId.toString())
          }
          legacyBehavior
          passHref>
          <Button icon={<QuestionCircleOutlined />}>Задать вопрос</Button>
        </Link>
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
        <ProblemSendSolutionFileBtn />
        <ProblemSendSolutionBtn code={code} languageId={languageId}>
          Отправить
        </ProblemSendSolutionBtn>
      </Flex>
    </Flex>
  );
};

'use client';

import type { MenuProps } from 'antd/lib';
import type { LanguageId } from '@/entities/problem';
import type { EditorProps } from '@monaco-editor/react';
import {
  DEFAULT_LANGUAGE_ID,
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
import styles from './problemCodePanel.module.scss';
import Link from 'next/link';
import { storageService } from '@/shared/lib';

export const ProblemCodePanel = () => {
  const { data: problem, isLoading: isProblemLoading } = useProblem();

  const { contestId } = useProblemParams();

  const [languageId, setLanguageId] = useState<LanguageId>(DEFAULT_LANGUAGE_ID);
  const [code, setCode] = useState<string>('');

  useEffect(() => {
    if (problem) {
      const initialCode =
        (storageService.get(
          PROBLEM_LOCAL_STORAGE_KEYS.EDITOR_CODE(
            problem.contestId.toString(),
            problem.level
          )
        ) as string | undefined) || problem.defaultCode.code;

      setCode(initialCode);
      setLanguageId(problem.defaultCode.languageId);
    }
  }, [problem]);

  const handleSelectLanguage: MenuProps['onClick'] = (event) => {
    setLanguageId(Number(event.key) as LanguageId);
  };

  const handleChangeCode: EditorProps['onChange'] = (event) => {
    if (event !== undefined && problem) {
      setCode(event);
      storageService.set(
        PROBLEM_LOCAL_STORAGE_KEYS.EDITOR_CODE(
          problem.contestId.toString(),
          problem.level
        ),
        event
      );
    }
  };

  return (
    <Flex gap="small" vertical className={styles.container}>
      <Flex justify="space-between">
        <LanguageDropdown
          isLoading={isProblemLoading}
          selectedLanguage={languageId}
          languages={problem?.acceptedLanguages || []}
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

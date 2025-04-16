'use client';

import type { ProblemSendSolutionFileModalProps } from './problemSendSolutionFileModal.types';
import { SecondaryButtonConfigProvider } from '@/shared/providers';
import { ProblemSendSolutionFileDragger } from '../problemSendSolutionFileDragger';
import type { MenuProps } from 'antd';
import { Button, Modal, Flex, message } from 'antd';
import { useState } from 'react';
import {
  DEFAULT_LANGUAGE_ID,
  LanguageDropdown,
  useCheckProblemSolution,
  useProblem,
  type LanguageId,
} from '@/entities/problem';
import Title from 'antd/es/typography/Title';
import styles from './problemSendSolutionFileModal.module.scss';

export const ProblemSendSolutionFileModal = ({
  onCancel,
  onSendSolution,
  ...props
}: ProblemSendSolutionFileModalProps) => {
  const { data: problem, isLoading: isProblemLoading } = useProblem();

  const [messageApi, contextHolder] = message.useMessage();

  const [code, setCode] = useState<string>('');
  const [languageId, setLanguageId] = useState<LanguageId>(DEFAULT_LANGUAGE_ID);

  const { checkProblemSolution } = useCheckProblemSolution(code, languageId);

  const handleSelectLanguage: MenuProps['onClick'] = (event) => {
    setLanguageId(Number(event.key) as LanguageId);
  };

  const handleCheckProblemSolution = () => {
    checkProblemSolution();
    messageApi.success('Решение успешно отправлено на проверку');
    onSendSolution();
    onCancel();
  };

  return (
    <>
      {contextHolder}
      <Modal
        closeIcon={null}
        onCancel={onCancel}
        title={
          <Title level={3} className={styles.title}>
            Загрузка файлов
          </Title>
        }
        footer={[
          <Button key="back" size="large" onClick={onCancel}>
            Отмена
          </Button>,
          <SecondaryButtonConfigProvider key="submit">
            <Button
              size="large"
              disabled={!code}
              onClick={handleCheckProblemSolution}>
              Отправить решение
            </Button>
          </SecondaryButtonConfigProvider>,
        ]}
        classNames={{
          header: styles.header,
          footer: styles.footer,
        }}
        {...props}>
        <Flex vertical gap="large">
          <LanguageDropdown
            isLoading={isProblemLoading}
            selectedLanguage={languageId}
            languages={problem?.acceptedLanguages || []}
            onClick={handleSelectLanguage}
          />
          <ProblemSendSolutionFileDragger onChangeCode={setCode} />
        </Flex>
      </Modal>
    </>
  );
};

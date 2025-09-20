'use client';

import type { ProblemSendSolutionFileModalProps } from './problemSendSolutionFileModal.types';
import type { MenuProps } from 'antd';
import type { LanguageId } from '@/entities/problem';
import { ProblemSendSolutionFileDragger } from '../problemSendSolutionFileDragger';
import { Button, Modal, Flex } from 'antd';
import { useState } from 'react';
import {
  DEFAULT_LANGUAGE_ID,
  LanguageDropdown,
  useProblem,
} from '@/entities/problem';
import Title from 'antd/es/typography/Title';
import styles from './problemSendSolutionFileModal.module.scss';
import { ProblemSendSolutionBtn } from '../../../problemSendSolutionBtn';

export const ProblemSendSolutionFileModal = ({
  onCancel,
  ...props
}: ProblemSendSolutionFileModalProps) => {
  const { data: problem, isLoading: isProblemLoading } = useProblem();

  const [code, setCode] = useState<string>('');
  const [languageId, setLanguageId] = useState<LanguageId>(DEFAULT_LANGUAGE_ID);

  const handleSelectLanguage: MenuProps['onClick'] = (event) => {
    setLanguageId(Number(event.key) as LanguageId);
  };

  return (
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
        <ProblemSendSolutionBtn
          key="submit"
          code={code}
          languageId={languageId}
          onSend={onCancel}
        />,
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
          languages={problem?.languages.map((item) => item.id) || []}
          onClick={handleSelectLanguage}
        />
        <ProblemSendSolutionFileDragger onChangeCode={setCode} />
      </Flex>
    </Modal>
  );
};

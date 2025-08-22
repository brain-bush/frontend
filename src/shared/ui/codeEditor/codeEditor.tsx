'use client';

import type * as monaco from 'monaco-editor';
import type { EditorProps } from '@monaco-editor/react';
import { Editor } from '@monaco-editor/react';
import { useTheme } from '../../hooks';
import { Flex } from 'antd';
import { CopyBtn } from '../copyBtn';
import styles from './codeEditor.module.scss';

export const CodeEditor = ({ value, ...props }: EditorProps) => {
  const { theme } = useTheme();

  const beforeMount = (monacoInstance: typeof monaco) => {
    monacoInstance.editor.defineTheme('light-custom', {
      base: 'vs',
      inherit: true,
      rules: [],
      colors: {
        'editorGutter.background': '#ededed',
        'editor.background': '#ffffff',
        'editor.foreground': '#0000000f',
      },
    });
    monacoInstance.editor.defineTheme('dark-custom', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editorGutter.background': '#3b3c4d',
        'editor.background': '#2f3042',
        'editor.foreground': '#FFFFFF0F',
      },
    });

    const initialTheme = theme === 'dark' ? 'dark-custom' : 'light-custom';
    monacoInstance.editor.setTheme(initialTheme);
  };

  return (
    <>
      <Flex
        justify="space-between"
        align="center"
        className={styles.solutionName}>
        Solution
        <CopyBtn text={value} />
      </Flex>
      <Editor
        value={value}
        className={styles.editor}
        beforeMount={beforeMount}
        theme={theme === 'dark' ? 'dark-custom' : 'light-custom'}
        options={{
          lineNumbers: 'on',
          minimap: { enabled: false },
          fontFamily: `'Courier Prime', 'Inter', sans-serif`,
        }}
        {...props}
      />
    </>
  );
};

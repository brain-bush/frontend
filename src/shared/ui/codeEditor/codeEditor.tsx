'use client';
import type * as monaco from 'monaco-editor';
import type { EditorProps } from '@monaco-editor/react';
import { Editor } from '@monaco-editor/react';
import styles from './codeEditor.module.scss';
import { useTheme } from '../../hooks';

export const CodeEditor = ({ ...props }: EditorProps) => {
  const { theme } = useTheme();

  const beforeMount = (monacoInstance: typeof monaco) => {
    monacoInstance.editor.defineTheme('light-custom', {
      base: 'vs',
      inherit: true,
      rules: [],
      colors: {
        'editorGutter.background': '#ededed',
        'editor.background': '#ffffff',
        'editor.foreground': '#000000',
      },
    });
    monacoInstance.editor.defineTheme('dark-custom', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editorGutter.background': '#3b3c4d',
        'editor.background': '#2f3042',
        'editor.foreground': '#d4d4d4',
      },
    });

    const initialTheme = theme === 'dark' ? 'dark-custom' : 'light-custom';
    monacoInstance.editor.setTheme(initialTheme);
  };

  return (
    <>
      <div className={styles.solutionName}>Solution</div>
      <Editor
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

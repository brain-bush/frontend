import { Editor, loader } from '@monaco-editor/react';
import React from 'react';
import type { CodeEditorProps } from './codeEditor.types';
import styles from './codeEditor.module.scss';
import type Monaco from 'monaco-editor';

export const CodeEditor = ({
  language = 'javascript',
  width = '100%',
  height = '90%',
}: CodeEditorProps) => {
  loader.init().then((monaco: typeof Monaco) => {
    monaco.editor.defineTheme('light-custom', {
      base: 'vs',
      inherit: true,
      rules: [],
      colors: {
        'editorGutter.background': '#ededed',
      },
    });
  });

  return (
    <>
      <div className={styles.solutionName}>Solution</div>
      <Editor
        language={language}
        theme="light-custom"
        value={`function hello() {\n  console.log('Hello, world!');\n}`}
        options={{
          lineNumbers: 'on',
          minimap: { enabled: false },
        }}
        height={height}
        width={width}
      />
    </>
  );
};

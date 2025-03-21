import type Monaco from 'monaco-editor';
import type { CodeEditorProps } from './codeEditor.types';
import { Editor, loader } from '@monaco-editor/react';
import styles from './codeEditor.module.scss';

export const CodeEditor = ({ ...props }: CodeEditorProps) => {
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
        theme="light-custom"
        value={`function hello() {\n  console.log('Hello, world!');\n}`}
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

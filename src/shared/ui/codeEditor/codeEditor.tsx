import { Editor } from '@monaco-editor/react';
import React from 'react';
import type { CodeEditorProps } from './codeEditor.types';
import styles from './codeEditor.module.scss';

//Стили для номеров строк
const customStyles = `
  .margin-view-overlays {
    background-color: #ededed;
    color: #000000;
    border-bottom-left-radius
  }
`;

const injectStyles = () => {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = customStyles;
  document.head.appendChild(styleElement);
};

export const CodeEditor = ({
  language = 'javascript',
  width = '100%',
  heigth = '90%',
}: CodeEditorProps) => {
  React.useEffect(() => {
    injectStyles();
  }, []);
  return (
    <>
      <div className={styles.solutionName}>Solution</div>
      <Editor
        language={language}
        theme="vs-light"
        value={`function hello() {\n  console.log('Hello, world!');\n}`}
        options={{
          lineNumbers: 'on',
          minimap: { enabled: false },
        }}
        height={heigth}
        width={width}></Editor>
    </>
  );
};

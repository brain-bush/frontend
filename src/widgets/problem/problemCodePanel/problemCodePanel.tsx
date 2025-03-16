import { Button, Flex } from 'antd';
import { LanguageDropdown } from '../ui/languageDropdown';
import { PaperClipOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { CodeEditor } from '@/shared/ui/codeEditor';
import type { ProblemCodePanelProps } from './problemCodePanel.types';

export const ProblemCodePanel = ({
  handleDropdownClick,
  language,
}: ProblemCodePanelProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: '#fff',
        borderRadius: '8px',
        padding: '1em',
        gap: '1em',
      }}>
      <Flex justify="space-between">
        <LanguageDropdown
          language={language}
          onClick={handleDropdownClick}></LanguageDropdown>
        <Button type="dashed" icon={<QuestionCircleOutlined />}>
          Задать вопрос
        </Button>
      </Flex>

      <div style={{ height: '100%' }}>
        <CodeEditor
          width="100%"
          height="80%"
          language={language.toLowerCase()}></CodeEditor>
      </div>
      <Flex justify="flex-end" gap={'5px'} style={{ height: '7%' }}>
        <Button icon={<PaperClipOutlined />}></Button>
        <Button
          color="default"
          variant="solid"
          style={{ backgroundColor: '#555555' }}>
          Отправить
        </Button>
      </Flex>
    </div>
  );
};

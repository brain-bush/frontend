'use client';

import type { ProblemSendSolutionFileDraggerProps } from './problemSendSolutionFileDragger.types';
import type { UploadChangeParam } from 'antd/es/upload';
import type { UploadFile } from 'antd';
import { Button, Flex, message } from 'antd';
import Dragger from 'antd/es/upload/Dragger';
import Text from 'antd/es/typography/Text';

export const ProblemSendSolutionFileDragger = ({
  onChangeCode,
  ...props
}: ProblemSendSolutionFileDraggerProps) => {
  const [messageApi, contextHolder] = message.useMessage();

  const clearCode = () => {
    onChangeCode('');
  };

  const handleChange = (info: UploadChangeParam<UploadFile<unknown>>) => {
    const { status, name, originFileObj } = info.file;

    if (status === 'done' || status === 'removed') {
      const reader = new FileReader();

      reader.onload = (event) => {
        const fileContent = event.target?.result;

        if (status === 'removed') {
          clearCode();
        } else if (typeof fileContent === 'string') {
          onChangeCode(fileContent);
          messageApi.success(name);
        } else {
          clearCode();
          messageApi.error(name);
        }
      };

      reader.onerror = () => {
        messageApi.error(name);
      };

      if (originFileObj) {
        reader.readAsText(originFileObj);
      }
    }
  };

  return (
    <>
      {contextHolder}
      <Dragger
        height={260}
        maxCount={1}
        // beforeUpload={(file) => {}}
        onChange={handleChange}
        {...props}>
        <Flex vertical gap="middle">
          <div>
            <Button size="large">Выбрать файл</Button>
          </div>
          <Flex vertical>
            <Text>или перетащите его на экран</Text>
            <Text type="secondary">Можно загрузить только один файл</Text>
          </Flex>
        </Flex>
      </Dragger>
    </>
  );
};

import { Alert, Divider, Tag } from 'antd';
import Paragraph from 'antd/es/typography/Paragraph';
import Title from 'antd/es/typography/Title';
import React from 'react';
import { CodeExample } from '../codeExample';

export const ProblemDescription = () => {
  return (
    <div style={{ paddingLeft: '2em', paddingRight: '2em' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <Title>12.3 Lorem Ipsum</Title>
        <Alert
          style={{ maxHeight: '40px' }}
          message="Success"
          type="success"
          showIcon
        />
      </div>
      <div style={{ marginBottom: '5px' }}>
        <Tag color="lime">Easy</Tag>
        <Tag>Time:20s</Tag>
        <Tag>Memory:256mb</Tag>
      </div>
      <Divider style={{ margin: '1em' }}></Divider>
      <div style={{ marginBottom: '2em' }}>
        <Tag>Tag 1</Tag>
        <Tag>Tag 2</Tag>
        <Tag>Tag 3</Tag>
      </div>
      <Paragraph>
        Повседневная практика показывает, что социально-экономическое развитие
        выявляет срочную потребность соответствующих условий активизации. Не
        следует, однако, забывать, что базовый вектор развития прекрасно
        подходит для реализации модели развития. <br />
        <br />
        Противоположная точка зрения подразумевает, что предприниматели в сети
        интернет, которые представляют собой яркий пример
        континентально-европейского типа политической культуры, будут призваны к
        ответу! Как уже неоднократно упомянуто, предприниматели в сети интернет
        лишь добавляют фракционных разногласий и указаны как претенденты на роль
        ключевых факторов. Разнообразный и богатый опыт говорит нам, что курс на
        социально-ориентированный национальный проект играет определяющее
        значение для соответствующих условий активизации.
        <br />
        <br /> В своём стремлении повысить качество жизни, они забывают, что
        внедрение современных методик однозначно фиксирует необходимость
        приоретизации разума над эмоциями. Повседневная практика показывает, что
        социально-экономическое развитие выявляет срочную потребность
        соответствующих условий активизации. Не следует, однако, забывать, что
        базовый вектор развития прекрасно подходит для реализации модели
        развития.
      </Paragraph>
      <Title level={3}>Ограничения</Title>
      <Paragraph>{`1 <= nums1.length, nums2.length <= 10^5`}</Paragraph>
      <Paragraph>{`1 <= nums1.length, nums2.length <= 10^5`}</Paragraph>
      <Title level={4}>Пример 1</Title>
      <div style={{ display: 'flex', gap: '2em', marginBottom: '20px' }}>
        <CodeExample title="Input">
          1 2 3 4 5
          <br />6 7 8 9 0
        </CodeExample>
        <CodeExample title="Output">
          0 9 8 7 6
          <br />5 4 3 2 1
        </CodeExample>
      </div>
    </div>
  );
};

import { Divider, Flex, Tag } from 'antd';
import { CodeExample } from '../codeExample';
import { SuccessAlert } from '@/shared/ui';
import Paragraph from 'antd/es/typography/Paragraph';
import Title from 'antd/es/typography/Title';
import styles from './problemDescription.module.scss';

export const ProblemDescription = () => {
  return (
    <div className={styles.container}>
      <Flex justify="space-between" align="center">
        <Title level={3} className={styles.problemTitle}>
          12.3 Lorem Ipsum
        </Title>
        <SuccessAlert />
      </Flex>
      <div>
        <Tag color="green">Easy</Tag>
        <Tag>Time: 20 s</Tag>
        <Tag>Memory: 256 Mb</Tag>
      </div>
      <Divider className={styles.divider}></Divider>
      <ul className={styles.tags}>
        {Array.from({ length: 20 }, (_, index) => (
          <li className={styles.tagContainer} key={index}>
            <Tag>Tag {index + 1}</Tag>
          </li>
        ))}
      </ul>
      <Paragraph className={styles.description}>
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
        значение для соответствующих условий активизации. <br />
        <br />В своём стремлении повысить качество жизни, они забывают, что
        внедрение современных методик однозначно фиксирует необходимость
        приоретизации разума над эмоциями. Повседневная практика показывает, что
        социально-экономическое развитие выявляет срочную потребность
        соответствующих условий активизации. Не следует, однако, забывать, что
        базовый вектор развития прекрасно подходит для реализации модели
        развития.
      </Paragraph>
      <Title level={4} className={styles.title}>
        Ограничения
      </Title>
      <Paragraph>{`1 <= nums1.length, nums2.length <= 10^5`}</Paragraph>
      <Paragraph>{`1 <= nums1.length, nums2.length <= 10^5`}</Paragraph>
      <Title level={4} className={styles.title}>
        Пример 1
      </Title>
      <Flex gap="small">
        <CodeExample title="Input">
          1 2 3 4 5
          <br />6 7 8 9 0
        </CodeExample>
        <CodeExample title="Output">
          0 9 8 7 6
          <br />5 4 3 2 1
        </CodeExample>
      </Flex>
    </div>
  );
};

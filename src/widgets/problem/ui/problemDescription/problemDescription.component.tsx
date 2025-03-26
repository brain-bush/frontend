'use client';

import { Divider, Flex, Tag } from 'antd';
import { SuccessAlert } from '@/shared/ui';
import {
  useGetProblemQuery,
  useProblemParams,
  CodeExample,
} from '@/entities/problem';
import { ProblemDifficultyTag } from '@/features/problemDifficultyTag';
import Paragraph from 'antd/es/typography/Paragraph';
import Title from 'antd/es/typography/Title';
import styles from './problemDescription.module.scss';

export const ProblemDescription = () => {
  const { contestId, problemLevel } = useProblemParams();

  const { data: problem } = useGetProblemQuery({
    contestId,
    problemLevel,
  });

  if (!problem) {
    return null;
  }

  const title = `${problem.problemLevel}. ${problem.name}`;
  const memoryLimit = `Memory: ${problem.limits.memory} Mb`;
  const timeLimit = `Time: ${problem.limits.time} s`;

  return (
    <div className={styles.container}>
      <Flex justify="space-between" align="center">
        <Title level={3} className={styles.problemTitle}>
          {title}
        </Title>
        {problem.isSolved && <SuccessAlert />}
      </Flex>
      <div>
        <ProblemDifficultyTag probemDifficulty={problem.difficulty} />
        <Tag>{timeLimit}</Tag>
        <Tag>{memoryLimit}</Tag>
      </div>
      <Divider className={styles.divider} />
      <ul className={styles.tags}>
        {problem.tags.map((tag) => (
          <li className={styles.tagContainer} key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
      <Paragraph className={styles.description}>
        {problem.description}
      </Paragraph>
      {problem.restrictions.length > 0 && (
        <>
          <Title level={4} className={styles.title}>
            Ограничения
          </Title>
          {problem.restrictions.map((restriction) => (
            <Paragraph key={restriction}>{restriction}</Paragraph>
          ))}
        </>
      )}
      {problem.tests.length > 0 && (
        <>
          <Title level={4} className={styles.title}>
            Пример 1
          </Title>
          <Flex vertical gap="middle">
            {problem.tests.map((test) => (
              <Flex gap="small" key={test.input}>
                <CodeExample title="Input">{test.input}</CodeExample>
                <CodeExample title="Output">{test.output}</CodeExample>
              </Flex>
            ))}
          </Flex>
        </>
      )}
    </div>
  );
};

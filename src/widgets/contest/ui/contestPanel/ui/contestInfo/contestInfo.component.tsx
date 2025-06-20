import type { ContestInfoProps } from "./contestInfo.types";
import { ContestMonitorLink, ContestTitle } from "@/entities/contest";
import { Flex } from "antd";
import Paragraph from "antd/es/typography/Paragraph";
import styles from "./contestInfo.module.scss";

export const ContestInfo = ({ info }: ContestInfoProps) => {
  const { contestId, name, description } = info;

  return (
    <Flex vertical gap="middle">
      <Flex gap="large" align="center" justify="space-between">
        <ContestTitle name={name} contestId={contestId} level={2} />
        <ContestMonitorLink contestId={contestId} />
      </Flex>
      <Flex vertical gap="small">
        <Flex vertical>
          <Paragraph strong className={styles.paragraph}>
            Вы стоите на старте нового вызова! 🚀
          </Paragraph>
          <Paragraph className={styles.paragraph}>{description}</Paragraph>
        </Flex>
        <Flex vertical>
          <Paragraph strong className={styles.paragraph}>
            Как будет проходить соревнование:
          </Paragraph>
          <ol className={styles.list}>
            <li>Выбираете доступную задачу из списка.</li>
            <li>
              Начинаете выполнение — статус задачи изменится на &quot;В
              процессе&quot;.
            </li>
            <li>Отправляете решение на проверку.</li>
            <li>
              Получаете обратную связь: принято, отклонено или требуется
              доработка.
            </li>
            <li>Продвигаетесь вверх по турнирной лестнице!</li>
          </ol>
        </Flex>
      </Flex>
    </Flex>
  );
};

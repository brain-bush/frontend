import type { NoticeListProps } from './noticeList.types';
import { NoticeCard } from '../noticeCard';
import { Divider, Empty, Flex } from 'antd';
import Text from 'antd/es/typography/Text';
import styles from './noticeList.module.scss';

export const NoticeList = ({ notices }: NoticeListProps) => {
  if (notices.length === 0) {
    return (
      <div>
        <Divider className={styles.divider} />
        <Empty
          description={<Text type="secondary">Уведомления отсутствуют</Text>}
          className={styles.empty}
        />
      </div>
    );
  }
  return (
    <Flex component="ul" vertical className={styles.notices}>
      {notices.map((notice) => (
        <li key={notice.noticeId} className={styles.list}>
          <Divider className={styles.divider} />
          <NoticeCard notice={notice} />
        </li>
      ))}
    </Flex>
  );
};

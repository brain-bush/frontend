import type { BackToContestLinkProps } from './backToContestLink.types';
import { ROUTER_PATHS } from '@/shared/constants';
import { IconText } from '@/shared/ui';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { BackToContestLinkConfigProvider } from './backToContestLink.providers';
import Link from 'next/link';
import styles from './backToContestLink.module.scss';

export const BackToContestLink = ({ contestId }: BackToContestLinkProps) => {
  return (
    <BackToContestLinkConfigProvider>
      <Link href={ROUTER_PATHS.CONTEST.INDEX(contestId)}>
        <IconText
          icon={<ArrowLeftOutlined />}
          text="К соревнованию"
          className={styles.iconText}
        />
      </Link>
    </BackToContestLinkConfigProvider>
  );
};

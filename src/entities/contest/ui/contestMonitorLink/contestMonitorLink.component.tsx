import type { ContestMonitorLinkProps } from './contestMonitorLink.types';
import { ROUTER_PATHS } from '@/shared/constants';
import { CrownOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import Link from 'next/link';

export const ContestMonitorLink = ({
  contestId,
  ...props
}: ContestMonitorLinkProps) => {
  return (
    <Link
      href={
        ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.MONITOR(contestId.toString())
      }
      legacyBehavior
      passHref>
      <Button icon={<CrownOutlined />} size="large" {...props}>
        Положение участников
      </Button>
    </Link>
  );
};

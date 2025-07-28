import type { DefaultProps } from '@/shared/types';
import { cn } from '@/shared/lib';
import styles from './contestsTabItemContainer.module.scss';

export const ContestsTabItemContainer = ({
  children,
  className,
}: DefaultProps) => {
  return <div className={cn(styles.tabContainer, className)}>{children}</div>;
};

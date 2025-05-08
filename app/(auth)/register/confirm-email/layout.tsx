import type { RouterLayoutProps } from '@/shared/types';
import { СonfirmEmailProvider } from '@/app/providers';

export default function СonfirmEmailLayout({ children }: RouterLayoutProps) {
  return <СonfirmEmailProvider>{children}</СonfirmEmailProvider>;
}

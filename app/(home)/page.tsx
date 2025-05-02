import { redirect } from 'next/navigation';
import { ROUTER_PATHS } from '@/shared/constants';

export default function HomePage() {
  redirect(ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS);
}

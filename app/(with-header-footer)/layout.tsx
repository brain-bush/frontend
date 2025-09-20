import type { RouterLayoutProps } from '@/shared/types';
import { AppHeader } from '@/widgets/appHeader';
import { Footer } from '@/widgets/footer';

export default function WithHeaderFooterLayout({
  children,
}: RouterLayoutProps) {
  return (
    <>
      <AppHeader />
      {children}
      <Footer />
    </>
  );
}

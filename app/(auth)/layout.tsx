import { AuthRedirectProvider } from '@/app/providers';
import { AuthLayout } from '@/views/auth';
import type { RouterLayoutProps } from '@/shared/types';

export default function AuthPageLayout({ children }: RouterLayoutProps) {
  return (
    <AuthRedirectProvider>
      <AuthLayout>{children}</AuthLayout>
    </AuthRedirectProvider>
  );
}

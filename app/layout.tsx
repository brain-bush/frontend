import '@ant-design/v5-patch-for-react-19';
import type { RouterLayoutProps } from '@/shared/types';
import type { Metadata } from 'next';
import { GlobalProvider } from '@/app/providers';
import { AppHeader } from '@/widgets/appHeader';
import { Footer } from '@/widgets/footer';
import 'normalize-scss';
import '../src/app/styles/index.scss';

export const metadata: Metadata = {
  title: 'BrainBush',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: RouterLayoutProps) {
  return (
    <html lang="ru">
      <body>
        <GlobalProvider>
          <AppHeader />
          {children}
          <Footer />
        </GlobalProvider>
      </body>
    </html>
  );
}

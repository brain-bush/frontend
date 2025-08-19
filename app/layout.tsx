import '@ant-design/v5-patch-for-react-19';
import { GlobalProvider } from '@/app/providers';
import type { RouterLayoutProps } from '@/shared/types';
import 'normalize-scss';
import '../src/app/styles/index.scss';

export default function RootLayout({ children }: RouterLayoutProps) {
  return (
    <html lang="ru">
      <title>BrainBush</title>
      <body>
        <GlobalProvider>{children}</GlobalProvider>
      </body>
    </html>
  );
}

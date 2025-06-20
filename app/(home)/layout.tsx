import { ProtectedProvider } from "@/app/providers";
import type { RouterLayoutProps } from "@/shared/types";

export default function HomePageLayout({ children }: RouterLayoutProps) {
  return <ProtectedProvider>{children}</ProtectedProvider>;
}

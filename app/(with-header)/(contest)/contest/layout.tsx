import type { RouterLayoutProps } from "@/shared/types";
import { ProtectedProvider } from "@/app/providers";

export default function ContestPageLayout({ children }: RouterLayoutProps) {
  return <ProtectedProvider>{children}</ProtectedProvider>;
}

import type { RouterLayoutProps } from "@/shared/types";
import { ConfirmEmailProvider } from "@/app/providers";

export default function СonfirmEmailLayout({ children }: RouterLayoutProps) {
  return <ConfirmEmailProvider>{children}</ConfirmEmailProvider>;
}

import type { RouterLayoutProps } from "@/shared/types";
import { AppHeader } from "@/widgets/appHeader";

export default function WithHeaderLayout({ children }: RouterLayoutProps) {
  return (
    <>
      <AppHeader />
      {children}
    </>
  );
}

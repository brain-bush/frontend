import type { DefaultProps } from "@/shared/types";
import { Inter, Courier_Prime } from "next/font/google";
import { cn } from "@/shared/lib";

const inter = Inter({
  subsets: ["latin"],
});

const courierPrime = Courier_Prime({
  weight: "400",
  subsets: ["latin"],
});

export const FontsProvider = ({ children }: DefaultProps) => {
  return (
    <div className={cn(inter.className, courierPrime.className)}>
      {children}
    </div>
  );
};

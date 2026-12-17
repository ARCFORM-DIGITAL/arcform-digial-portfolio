import type { ReactNode } from "react";
import VantaStoreShell from "@/components/vanta-store-shell";

export default function VantaLayout({ children }: { children: ReactNode }) {
  return <VantaStoreShell>{children}</VantaStoreShell>;
}

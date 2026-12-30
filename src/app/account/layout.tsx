import type { Metadata } from "next";
import { AdminShell } from "@/modules/AdminPortal";

export const metadata: Metadata = {
  title: {
    default: "My account",
    template: "%s · My account | Unique & Smart",
  },
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return <AdminShell>{children}</AdminShell>;
}

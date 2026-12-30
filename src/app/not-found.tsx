import type { Metadata } from "next";
import { NotFoundScreen } from "@/common/components/NotFoundScreen";
import { BottomNav } from "@/common/widgets/BottomNav";
import { Footer } from "@/common/widgets/Footer";
import { Header } from "@/common/widgets/Header";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <NotFoundScreen />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}

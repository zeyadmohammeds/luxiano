import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { QuickViewModal } from "@/components/products/QuickViewModal";
import { SearchModal } from "@/components/layout/SearchModal";
import { PolicyModal } from "@/components/layout/PolicyModal";
import { AccountModal } from "@/components/layout/AccountModal";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

export function StoreShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#090909]">
      <ScrollProgressBar />
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <PolicyModal />
      <AccountModal />
    </div>
  );
}

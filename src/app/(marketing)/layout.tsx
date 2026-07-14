import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import { CompareFloatingBar } from "@/features/properties/components/compare-floating-bar";

type MarketingLayoutProps = {
  children: React.ReactNode;
};

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 pt-20">
        {children}
      </main>
      <Footer />
      <CompareFloatingBar />
    </>
  );
}

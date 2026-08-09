import { SellerHero } from "@/features/dashboard/seller/components/seller-hero";
import { SellerAnalytics } from "@/features/dashboard/seller/components/seller-analytics";
import { SellerListings } from "@/features/dashboard/seller/components/seller-listings";
import { SellerForecast } from "@/features/dashboard/seller/components/seller-forecast";

export default function SellerDashboardPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#fffaf2]">
      <SellerHero />
      <SellerAnalytics />
      <SellerListings />
      <SellerForecast />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { UserCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

const buyerNav = [
  { label: "Properties", href: routes.properties },
  { label: "Agents", href: routes.agents },
  { label: "My Collection", href: "/dashboard/buyer#collection" },
  { label: "Viewings", href: "/dashboard/buyer#viewings" },
  { label: "Concierge", href: "/dashboard/buyer#concierge" },
];

const sellerNav = [
  { label: "My Listings", href: "/dashboard/seller#listings" },
  { label: "Performance", href: "/dashboard/seller#performance" },
  { label: "Market Insights", href: "/dashboard/seller#market" },
  { label: "Concierge", href: "/dashboard/seller#concierge" },
];

const agentNav = [
  { label: "Pipeline", href: "/dashboard/agent#pipeline" },
  { label: "Clients", href: "/dashboard/agent#clients" },
  { label: "Commissions", href: "/dashboard/agent#commissions" },
  { label: "Listings", href: "/dashboard/agent#listings" },
];

export function PortalHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  let currentNav = buyerNav;
  if (pathname.includes("/seller")) currentNav = sellerNav;
  if (pathname.includes("/agent")) currentNav = agentNav;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${isScrolled
            ? "bg-[#0a0a0a]/90 border-white/10 shadow-sm backdrop-blur-xl py-4"
            : "bg-transparent border-transparent py-6"
          }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 md:px-8 lg:px-12 transition-all">
          <Link
            href={routes.home}
            className="font-heading text-2xl font-bold tracking-wide transition-colors text-white hover:text-[#dcd4c1]"
            aria-label={`${siteConfig.name} home`}
          >
            {siteConfig.name}
          </Link>

          {/* Center Nav */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Portal navigation">
            {currentNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side Profile */}
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-[#818263] transition-colors"
            >
              <UserCircle size={18} />
              <span className="hidden sm:inline">Profile</span>
            </Link>
          </div>
        </div>
      </header>
      
      {/* Spacer & Breadcrumbs */}
      <div className="pt-28 px-4 md:px-12 max-w-[1400px] mx-auto w-full">
         <Breadcrumbs />
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { mainNavigation } from "@/config/navigation";
import { routes } from "@/config/routes";
import { MobileNav } from "@/components/layout/mobile-nav";
import { usePathname } from "next/navigation";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isDarkHeroPage = pathname === "/" || pathname === "/list-property" || pathname?.startsWith("/properties/");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? "bg-[#fffaf2]/95 border-[#dcd4c1]/50 shadow-sm backdrop-blur-xl py-4" 
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8 lg:px-12 transition-all">
        <Link
          href={routes.home}
          className={`font-heading text-2xl font-bold tracking-wide transition-colors ${
            (isScrolled || !isDarkHeroPage) ? "text-[#2c2a24] hover:text-[#818263]" : "text-white hover:text-white/80"
          }`}
          aria-label={`${siteConfig.name} home`}
        >
          {siteConfig.name}
        </Link>

        {/* Center Nav */}
        <nav className="absolute left-1/2 -translate-x-1/2 hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold tracking-wide transition-colors ${
                (isScrolled || !isDarkHeroPage) ? "text-[#2c2a24] hover:text-[#818263]" : "text-white/90 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side - List Property and Sign In */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/list-property"
            className={`text-sm font-semibold transition-colors ${
              (isScrolled || !isDarkHeroPage) ? "text-[#818263] hover:text-[#5c5d3f]" : "text-white/90 hover:text-white"
            }`}
          >
            List Property
          </Link>
          <Link
            href={routes.login}
            className={`text-sm font-bold transition-all px-5 py-2 rounded-full border ${
              (isScrolled || !isDarkHeroPage) 
                ? "border-[#2c2a24] text-[#2c2a24] hover:bg-[#2c2a24] hover:text-[#fffaf2]" 
                : "border-white text-white hover:bg-white hover:text-[#2c2a24]"
            }`}
          >
            Sign In
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { mainNavigation } from "@/config/navigation";
import { routes } from "@/config/routes";
import { useUIStore } from "@/stores/ui-store";
import { Button } from "@/components/ui/button";

export function MobileNav() {
  const { isMobileNavOpen, setMobileNavOpen, toggleMobileNav } = useUIStore();

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleMobileNav}
        aria-expanded={isMobileNavOpen}
        aria-controls="mobile-navigation"
        aria-label={isMobileNavOpen ? "Close menu" : "Open menu"}
      >
        {isMobileNavOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {isMobileNavOpen && (
        <nav
          id="mobile-navigation"
          className="absolute inset-x-0 top-16 border-b border-border bg-background px-4 py-6 shadow-soft"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-4">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block text-base text-foreground"
                  onClick={() => setMobileNavOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={routes.login}
                className="block text-base text-primary"
                onClick={() => setMobileNavOpen(false)}
              >
                Sign In
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}

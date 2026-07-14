import Link from "next/link";
import { dashboardNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";

export function DashboardSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-sidebar md:block">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <Link href={routes.dashboard} className="font-heading text-xl">
          {siteConfig.name}
        </Link>
      </div>
      <nav className="p-4" aria-label="Dashboard navigation">
        <ul className="space-y-1">
          {dashboardNavigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

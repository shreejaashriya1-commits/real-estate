import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerNavigation } from "@/config/navigation";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1b18] text-[#fffaf2] pt-20 pb-10">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 md:grid-cols-12 md:px-8 lg:px-12">
        <div className="md:col-span-4 space-y-6">
          <p className="font-heading text-4xl">{siteConfig.name}</p>
          <p className="text-sm leading-relaxed text-[#f6ead4]/80 max-w-sm">
            Curated access to exceptional homes, private estates, and iconic retreats worldwide.
          </p>
          <div className="mt-8 space-y-4">
            <h3 className="text-xs font-bold tracking-[0.25em] text-[#dcd4c1] uppercase">Newsletter</h3>
            <div className="flex group">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#818263] rounded-l-md transition-colors"
                aria-label="Email address"
              />
              <button aria-label="Subscribe" className="bg-[#818263] hover:bg-[#949576] transition flex items-center justify-center px-4 rounded-r-md group-focus-within:border-[#818263]">
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {Object.entries(footerNavigation).map(([section, items]) => (
            <nav key={section} aria-label={`${section} navigation`}>
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#818263] mb-6">
                {section}
              </h2>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={`${item.label}-${item.href}`}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/50">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

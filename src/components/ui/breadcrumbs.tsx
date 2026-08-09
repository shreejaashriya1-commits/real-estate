"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs() {
  const pathname = usePathname();
  
  if (pathname === "/") return null;

  const paths = pathname.split('/').filter(Boolean);
  
  return (
    <nav className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a39c89] mb-8" aria-label="Breadcrumb">
      <Link href="/" className="hover:text-white transition-colors flex items-center">
        <Home size={12} className="mr-1" />
        <span className="sr-only">Home</span>
      </Link>
      
      {paths.map((path, index) => {
        const href = `/${paths.slice(0, index + 1).join('/')}`;
        const isLast = index === paths.length - 1;
        const formattedPath = path.replace(/-/g, ' ');

        return (
          <div key={path} className="flex items-center space-x-2">
            <ChevronRight size={10} className="text-[#6b6658]" />
            {isLast ? (
              <span className="text-white" aria-current="page">
                {formattedPath}
              </span>
            ) : (
              <Link href={href} className="hover:text-white transition-colors">
                {formattedPath}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}

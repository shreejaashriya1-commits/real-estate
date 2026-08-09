"use client";

import { useRouter, usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

export function FloatingBackButton() {
  const router = useRouter();
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  // Hide on homepage or root paths where back doesn't make sense
  useEffect(() => {
    if (pathname === "/" || pathname === "/login") {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
  }, [pathname]);

  if (!isVisible) return null;

  return (
    <button
      onClick={() => router.back()}
      className="fixed bottom-8 left-8 z-50 flex items-center gap-2 bg-[#111111]/80 backdrop-blur-xl border border-white/10 text-white px-5 py-3 rounded-full shadow-2xl hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 group"
      aria-label="Go back"
    >
      <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
      <span className="text-xs font-bold uppercase tracking-widest">Back</span>
    </button>
  );
}

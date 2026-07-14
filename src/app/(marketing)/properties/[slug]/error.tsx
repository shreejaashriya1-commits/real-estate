"use client";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function ErrorBoundary({ _error, reset }: { _error: Error; reset: () => void }) {
   return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-[#fffaf2] border-t border-[#dcd4c1]/40 mt-20">
          <AlertCircle className="size-16 text-[#818263] mb-6" />
          <h1 className="text-4xl font-heading font-semibold text-[#2c2a24] mb-4">Record Inaccessible</h1>
          <p className="text-[#6b6658] mb-8 max-w-md">Our systems encountered a disruption verifying this specific estate record. The property may have been relocated off-market.</p>
          <div className="flex gap-4">
             <button onClick={() => reset()} className="px-6 py-3 bg-[#2c2a24] text-white font-bold tracking-widest text-xs uppercase rounded hover:bg-black transition">Reload Context</button>
             <Link href="/properties" className="px-6 py-3 border border-[#dcd4c1] text-[#2c2a24] font-bold tracking-widest text-xs uppercase rounded hover:bg-white transition">Return to Exclusives</Link>
          </div>
      </div>
   );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-5xl py-24 px-4 sm:px-8">
      <header className="mb-16">
        <h1 className="text-5xl font-heading font-bold text-[#2c2a24] mb-6">Join The Firm</h1>
        <p className="text-xl text-[#6b6658] max-w-2xl">Shape the future of luxury living properties. We are curating driven visionaries with an uncompromising dedication to architecture and discretion.</p>
      </header>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="p-8 border border-[#dcd4c1] bg-[#fdfaf5] shadow-sm transform transition hover:-translate-y-1">
          <h3 className="text-xl font-bold text-[#2c2a24] mb-2">Senior Estate Advisor</h3>
          <p className="text-[#818263] text-sm uppercase tracking-wider mb-4">Los Angeles, CA</p>
          <p className="text-[#6b6658] mb-6">Lead localized private sales spanning multi-million dollar portfolios. Require 5+ years of exclusive listing representation.</p>
          <Link href="/contact" className="inline-flex items-center text-[#5c5d3f] font-semibold hover:opacity-75">Apply Now <ArrowRight className="ml-2 w-4 h-4"/></Link>
        </div>
        <div className="p-8 border border-[#dcd4c1] bg-[#fdfaf5] shadow-sm transform transition hover:-translate-y-1">
          <h3 className="text-xl font-bold text-[#2c2a24] mb-2">Architectural Analyst</h3>
          <p className="text-[#818263] text-sm uppercase tracking-wider mb-4">New York, NY</p>
          <p className="text-[#6b6658] mb-6">Survey and evaluate premier estates for global listing induction. Structural and spatial expertise demanded.</p>
          <Link href="/contact" className="inline-flex items-center text-[#5c5d3f] font-semibold hover:opacity-75">Apply Now <ArrowRight className="ml-2 w-4 h-4"/></Link>
        </div>
      </div>
    </div>
  );
}

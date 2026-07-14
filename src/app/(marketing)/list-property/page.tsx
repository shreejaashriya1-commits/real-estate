import React from "react";
import Image from "next/image";
import { Building2, Key, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ListPropertyPage() {
  return (
    <div className="bg-[#fffaf2] min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full flex items-center justify-center -mt-[104px]">
        <Image 
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1920"
          alt="Luxury waterfront home"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 tracking-wide">
            List Your Property
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 font-medium">
            Join the world&apos;s most prestigious real estate portfolio. Let us showcase your exceptional property to our global network of discerning buyers.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-[#dcd4c1]/40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Selling Points */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-heading font-semibold text-[#2c2a24] mb-4">
                Why List With Haven Estate?
              </h2>
              <p className="text-[#6b6658] text-lg leading-relaxed">
                When you list with us, your property receives unparalleled exposure to high-net-worth individuals globally. We combine cutting-edge marketing with traditional bespoke service.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <div className="h-12 w-12 bg-[#818263]/10 rounded-full flex items-center justify-center">
                  <Star className="text-[#818263]" size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#2c2a24]">Global Reach</h3>
                <p className="text-[#6b6658]">Access to an exclusive network of international buyers and investors.</p>
              </div>
              <div className="space-y-3">
                <div className="h-12 w-12 bg-[#818263]/10 rounded-full flex items-center justify-center">
                  <Building2 className="text-[#818263]" size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#2c2a24]">Premium Marketing</h3>
                <p className="text-[#6b6658]">Cinematic tours, professional imagery, and bespoke marketing materials.</p>
              </div>
              <div className="space-y-3">
                <div className="h-12 w-12 bg-[#818263]/10 rounded-full flex items-center justify-center">
                  <Shield className="text-[#818263]" size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#2c2a24]">Discreet Service</h3>
                <p className="text-[#6b6658]">Unmatched confidentiality and privacy throughout the sales process.</p>
              </div>
              <div className="space-y-3">
                <div className="h-12 w-12 bg-[#818263]/10 rounded-full flex items-center justify-center">
                  <Key className="text-[#818263]" size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#2c2a24]">Expert Valuation</h3>
                <p className="text-[#6b6658]">Accurate pricing guidance backed by real-time market data.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#dcd4c1]/50">
            <h3 className="text-2xl font-bold text-[#2c2a24] mb-6 font-heading">
              Request a Valuation
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">First Name</label>
                  <Input placeholder="Jonathan" className="bg-[#fffaf2]/50 border-[#dcd4c1]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">Last Name</label>
                  <Input placeholder="Doe" className="bg-[#fffaf2]/50 border-[#dcd4c1]" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">Email Address</label>
                <Input type="email" placeholder="contact@example.com" className="bg-[#fffaf2]/50 border-[#dcd4c1]" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">Property Address</label>
                <Input placeholder="Enter the full property address" className="bg-[#fffaf2]/50 border-[#dcd4c1]" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">Property Details</label>
                <textarea 
                  rows={4}
                  className="w-full rounded-md border border-[#dcd4c1] bg-[#fffaf2]/50 px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:border-[#818263]"
                  placeholder="Tell us about the features that make your property unique"
                ></textarea>
              </div>

              <Button className="w-full bg-[#2c2a24] hover:bg-[#818263] text-white transition-colors h-12 text-md font-semibold tracking-wide">
                Submit Request
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

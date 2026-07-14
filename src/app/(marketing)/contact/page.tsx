import type { Metadata } from "next";
import Image from "next/image";
import { Phone, MapPin, Clock, ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with our luxury real estate concierge team.",
};

const offices = [
  {
    city: "Beverly Hills", region: "Americas Headquarters",
    address: "100 Luxury Way, Suite 400", zip: "CA 90210",
    phone: "+1 (310) 555-0192", time: "PST (GMT-8)"
  },
  {
    city: "London", region: "European Hub",
    address: "14 Mayfair Place", zip: "W1J 8AJ",
    phone: "+44 20 7946 0918", time: "GMT"
  },
  {
    city: "Dubai", region: "Middle East Branch",
    address: "Burj Khalifa Corporate, Level 112", zip: "Downtown Dubai",
    phone: "+971 4 332 9012", time: "GST (GMT+4)"
  }
];

const faqs = [
  { q: "Do you handle off-market listings?", a: "Yes, approximately 40% of our premium transactions are conducted entirely off-market to ensure maximum discretion for our ultra-high-net-worth clients." },
  { q: "How do I qualify for the White Glove Service?", a: "White Glove Services are available to registered buyers with verified liquid assets exceeding $10M, or sellers of properties appraised above $15M." },
  { q: "Can your concierge arrange private viewings via aircraft?", a: "Absolutely. Our dedicated concierge team has partnerships with elite charter services to orchestrate seamless travel and discreet property tours globally." },
];

export default function ContactPage() {
  return (
    <div className="bg-[#fffaf2] min-h-screen pb-24">
      
      {/* Luxury Hero */}
      <div className="relative h-[50vh] w-full pt-20">
        <Image src="https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&w=1920&q=80" alt="Contact Haven Estate" fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="text-center space-y-4 px-4 mt-12">
             <h1 className="text-5xl md:text-6xl font-heading font-semibold text-white drop-shadow-lg">Contact the Concierge</h1>
             <p className="text-xl text-[#dcd4c1] max-w-2xl mx-auto shadow-black drop-shadow-md">Discreet, personalized real estate services operating at the highest echelons of global wealth.</p>
           </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 space-y-24 mt-16">
        
        {/* Contact Form & Main Info */}
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="bg-white p-8 md:p-12 border border-[#dcd4c1] shadow-2xl rounded-2xl relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#818263]/5 rounded-bl-[100px] pointer-events-none"></div>
             <h3 className="text-3xl font-heading font-semibold mb-2 text-[#2c2a24]">Direct Inquiry</h3>
             <p className="text-[#6b6658] mb-8">Please detail your requirements. A dedicated director will respond within two hours.</p>
             
             <form className="space-y-6">
               <div className="grid md:grid-cols-2 gap-6">
                 <div>
                   <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">First Name</label>
                   <input className="w-full mt-2 border-b border-[#dcd4c1] bg-transparent py-2 focus:outline-none focus:border-[#2c2a24] text-[#2c2a24]" />
                 </div>
                 <div>
                   <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">Last Name</label>
                   <input className="w-full mt-2 border-b border-[#dcd4c1] bg-transparent py-2 focus:outline-none focus:border-[#2c2a24] text-[#2c2a24]" />
                 </div>
               </div>
               <div>
                 <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">Email Address</label>
                 <input type="email" className="w-full mt-2 border-b border-[#dcd4c1] bg-transparent py-2 focus:outline-none focus:border-[#2c2a24] text-[#2c2a24]" />
               </div>
               <div>
                 <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">Purpose of Inquiry</label>
                 <select className="w-full mt-2 border-b border-[#dcd4c1] bg-transparent py-2 focus:outline-none focus:border-[#2c2a24] text-[#2c2a24]">
                   <option>Acquiring a Property</option>
                   <option>Listing a Property</option>
                   <option>White Glove Concierge Request</option>
                   <option>Press / Media</option>
                 </select>
               </div>
               <div>
                 <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">Message Details</label>
                 <textarea rows={4} className="w-full mt-2 border border-[#dcd4c1] bg-[#fffaf2] p-4 text-sm focus:outline-none focus:border-[#2c2a24] text-[#2c2a24] rounded-lg"></textarea>
               </div>
               <button type="button" className="w-full bg-[#2c2a24] text-white font-bold py-4 uppercase tracking-wider hover:bg-[#403d35] transition rounded-lg">Submit Request</button>
             </form>
          </div>
          
          <div className="space-y-12 flex flex-col justify-center">
            <div>
              <h2 className="text-4xl font-heading font-semibold text-[#2c2a24] mb-4">Global Reach, Local Authority</h2>
              <p className="text-lg text-[#6b6658] leading-relaxed">Our network spans the most prestigious markets in the world. Whether you are in Los Angeles, London, or Dubai, Haven Estate provides seamless, uninterrupted service.</p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
               {offices.map((office, i) => (
                 <div key={i} className="space-y-2 border-l-2 border-[#818263] pl-4">
                   <h4 className="text-xs font-bold uppercase tracking-widest text-[#818263]">{office.region}</h4>
                   <p className="text-2xl font-heading text-[#2c2a24]">{office.city}</p>
                   <p className="text-sm text-[#6b6658]">{office.address}<br/>{office.zip}</p>
                   <p className="text-sm font-semibold flex items-center gap-2 mt-2 text-[#2c2a24]"><Phone className="size-3" /> {office.phone}</p>
                   <p className="text-xs font-semibold flex items-center gap-2 text-[#a09e97]"><Clock className="size-3" /> {office.time}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Map Mockup & FAQ */}
        <div className="grid lg:grid-cols-2 gap-16 border-t border-[#dcd4c1] pt-16">
           
           <div className="space-y-8">
             <h2 className="text-3xl font-heading font-semibold text-[#2c2a24]">Frequently Asked Questions</h2>
             <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-white border border-[#dcd4c1] rounded-xl overflow-hidden group cursor-pointer">
                    <div className="flex justify-between items-center p-6 bg-[#fffaf2] group-hover:bg-[#f6ead4] transition">
                      <h4 className="font-semibold text-[#2c2a24] pr-4">{faq.q}</h4>
                      <ChevronDown className="size-5 text-[#818263] group-hover:rotate-180 transition-transform duration-300" />
                    </div>
                    {/* Simulated visual state of accordion being briefly open/closed, for luxury feel we just always show it in this static mockup as flex */}
                    <div className="p-6 border-t border-[#dcd4c1]/50 text-sm text-[#6b6658] leading-relaxed">
                      {faq.a}
                    </div>
                  </div>
                ))}
             </div>
           </div>

           <div>
              <h2 className="text-3xl font-heading font-semibold text-[#2c2a24] mb-8">Headquarters</h2>
              <div className="bg-gray-200 h-96 w-full rounded-2xl overflow-hidden relative border-4 border-white shadow-xl group">
                  <Image src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80" alt="Map" fill sizes="100vw" className="object-cover opacity-60 mix-blend-multiply filter contrast-125" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition duration-500"></div>
                  
                  {/* Pin */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="bg-[#2c2a24] text-white p-3 rounded-full shadow-2xl relative z-10 animate-bounce">
                      <MapPin className="size-6" />
                    </div>
                    <div className="bg-white px-4 py-2 mt-2 rounded shadow-lg font-bold text-sm text-[#2c2a24]">Beverly Hills HQ</div>
                  </div>
              </div>
           </div>

        </div>

      </div>
    </div>
  );
}

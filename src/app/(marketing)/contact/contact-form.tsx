"use client";

import { useActionState } from "react";
import { submitContactInquiry } from "@/features/inquiries/actions";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactInquiry, { success: false, errors: {} });

  if (state.success) {
    return (
      <div className="bg-[#f6ead4] p-8 rounded-xl border border-[#818263]/30 flex flex-col items-center text-center space-y-4">
        <CheckCircle2 className="size-16 text-[#818263]" />
        <h3 className="text-2xl font-heading font-semibold text-[#2c2a24]">Inquiry Submitted</h3>
        <p className="text-[#6b6658]">A director from our concierge team will review your requirements and respond within two hours securely.</p>
        <button onClick={() => window.location.reload()} className="bg-transparent border border-[#2c2a24] px-4 py-2 text-sm text-[#2c2a24] hover:bg-[#2c2a24] hover:text-white mt-4 rounded-lg font-bold">
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      
      {state.serverError && (
         <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm font-semibold border border-red-200">
            {state.serverError}
         </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">First Name</label>
          <input name="firstName" className="w-full mt-2 border-b border-[#dcd4c1] bg-transparent py-2 focus:outline-none focus:border-[#2c2a24] text-[#2c2a24]" />
          {state.errors?.firstName && <p className="text-red-500 text-xs font-semibold mt-1">{state.errors.firstName[0]}</p>}
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">Last Name</label>
          <input name="lastName" className="w-full mt-2 border-b border-[#dcd4c1] bg-transparent py-2 focus:outline-none focus:border-[#2c2a24] text-[#2c2a24]" />
          {state.errors?.lastName && <p className="text-red-500 text-xs font-semibold mt-1">{state.errors.lastName[0]}</p>}
        </div>
      </div>
      <div>
        <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">Email Address</label>
        <input name="email" type="email" className="w-full mt-2 border-b border-[#dcd4c1] bg-transparent py-2 focus:outline-none focus:border-[#2c2a24] text-[#2c2a24]" />
        {state.errors?.email && <p className="text-red-500 text-xs font-semibold mt-1">{state.errors.email[0]}</p>}
      </div>
      <div>
        <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">Purpose of Inquiry</label>
        <select name="purpose" className="w-full mt-2 border-b border-[#dcd4c1] bg-transparent py-2 focus:outline-none focus:border-[#2c2a24] text-[#2c2a24]">
          <option value="Acquiring a Property">Acquiring a Property</option>
          <option value="Listing a Property">Listing a Property</option>
          <option value="White Glove Concierge Request">White Glove Concierge Request</option>
          <option value="Press / Media">Press / Media</option>
        </select>
        {state.errors?.purpose && <p className="text-red-500 text-xs font-semibold mt-1">{state.errors.purpose[0]}</p>}
      </div>
      <div>
        <label className="text-[10px] uppercase tracking-widest font-bold text-[#818263]">Message Details</label>
        <textarea name="details" rows={4} className="w-full mt-2 border border-[#dcd4c1] bg-[#fffaf2] p-4 text-sm focus:outline-none focus:border-[#2c2a24] text-[#2c2a24] rounded-lg"></textarea>
        {state.errors?.details && <p className="text-red-500 text-xs font-semibold mt-1">{state.errors.details[0]}</p>}
      </div>
      <button disabled={pending} type="submit" className={`w-full bg-[#2c2a24] text-white font-bold py-4 uppercase tracking-wider hover:bg-[#403d35] transition rounded-lg ${pending ? 'opacity-50' : ''}`}>
        {pending ? "Submitting Request..." : "Submit Request"}
      </button>
    </form>
  );
}

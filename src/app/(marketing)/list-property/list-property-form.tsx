"use client";

import { useActionState } from "react";
import { submitListingValuation } from "@/features/inquiries/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2 } from "lucide-react";

export function ListPropertyForm() {
  const [state, formAction, pending] = useActionState(submitListingValuation, { success: false, errors: {} });

  if (state.success) {
    return (
      <div className="bg-[#f6ead4] p-8 rounded-xl border border-[#818263]/30 flex flex-col items-center text-center space-y-4">
        <CheckCircle2 className="size-16 text-[#818263]" />
        <h3 className="text-2xl font-heading font-semibold text-[#2c2a24]">Request Received</h3>
        <p className="text-[#6b6658]">Thank you for considering Haven Estate. One of our global advisors will review your property details and contact you securely within 24 hours.</p>
        <Button onClick={() => window.location.reload()} className="bg-transparent border border-[#2c2a24] text-[#2c2a24] hover:bg-[#2c2a24] hover:text-white mt-4">
          Submit Another Request
        </Button>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">First Name</label>
          <Input name="firstName" placeholder="Jonathan" className="bg-[#fffaf2]/50 border-[#dcd4c1]" />
          {state.errors?.firstName && <p className="text-red-500 text-xs font-semibold">{state.errors.firstName[0]}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">Last Name</label>
          <Input name="lastName" placeholder="Doe" className="bg-[#fffaf2]/50 border-[#dcd4c1]" />
          {state.errors?.lastName && <p className="text-red-500 text-xs font-semibold">{state.errors.lastName[0]}</p>}
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">Email Address</label>
        <Input name="email" type="email" placeholder="contact@example.com" className="bg-[#fffaf2]/50 border-[#dcd4c1]" />
        {state.errors?.email && <p className="text-red-500 text-xs font-semibold">{state.errors.email[0]}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">Property Address</label>
        <Input name="address" placeholder="Enter the full property address" className="bg-[#fffaf2]/50 border-[#dcd4c1]" />
        {state.errors?.address && <p className="text-red-500 text-xs font-semibold">{state.errors.address[0]}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-[#6b6658] uppercase tracking-wider">Property Details</label>
        <textarea 
          name="details"
          rows={4}
          className="w-full rounded-md border border-[#dcd4c1] bg-[#fffaf2]/50 px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:border-[#818263]"
          placeholder="Tell us about the features that make your property unique"
        ></textarea>
        {state.errors?.details && <p className="text-red-500 text-xs font-semibold">{state.errors.details[0]}</p>}
      </div>

      <Button disabled={pending} type="submit" className={`w-full ${pending ? 'opacity-50 cursor-not-allowed' : ''} bg-[#2c2a24] hover:bg-[#818263] text-white transition-colors h-12 text-md font-semibold tracking-wide`}>
        {pending ? "Submitting Request..." : "Submit Request"}
      </Button>
    </form>
  );
}

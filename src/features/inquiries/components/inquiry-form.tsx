"use client";

import { useState } from "react";
import { submitInquiry } from "../services";

interface InquiryFormProps {
  propertyId: string;
  agentId: string;
  propertyTitle: string;
}

export function InquiryForm({ propertyId, agentId, propertyTitle }: InquiryFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      property_id: propertyId,
      agent_id: agentId,
      user_id: null, // Would require auth context if logged in
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: null,
      message: formData.get("message") as string,
    };

    try {
      await submitInquiry(data);
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    } catch (err: unknown) {
      const e = err as Error;
      setError(e.message || "Failed to submit inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="bg-[#818263]/10 border border-[#818263]/20 p-6 rounded-md text-center">
        <h3 className="text-lg font-bold text-[#2c2a24] mb-2">Inquiry Sent Successfully</h3>
        <p className="text-sm text-[#6b6658]">The agent will be in touch with you shortly regarding {propertyTitle}.</p>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded">{error}</div>}
      <div>
        <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[#2c2a24] mb-2">Full Name</label>
        <input id="name" name="name" type="text" className="w-full bg-[#f6ead4]/30 border border-[#dcd4c1] px-4 py-3 text-sm focus:outline-none focus:border-[#818263] transition-colors" placeholder="John Doe" required disabled={loading} />
      </div>
      <div>
        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#2c2a24] mb-2">Email Address</label>
        <input id="email" name="email" type="email" className="w-full bg-[#f6ead4]/30 border border-[#dcd4c1] px-4 py-3 text-sm focus:outline-none focus:border-[#818263] transition-colors" placeholder="john@example.com" required disabled={loading} />
      </div>
      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#2c2a24] mb-2">Message</label>
        <textarea id="message" name="message" rows={4} className="w-full bg-[#f6ead4]/30 border border-[#dcd4c1] px-4 py-3 text-sm focus:outline-none focus:border-[#818263] transition-colors resize-none" placeholder="I am interested in this property..." required defaultValue={`I would like to schedule a viewing for ${propertyTitle}.`} disabled={loading}></textarea>
      </div>
      <button type="submit" className="w-full bg-[#2c2a24] text-white py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#403d35] transition-colors mt-2 disabled:opacity-50 flex justify-center items-center" disabled={loading}>
        {loading ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}

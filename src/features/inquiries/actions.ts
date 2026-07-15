"use server"

import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const valuationSchema = z.object({
  firstName: z.string().min(1, "First name is required").trim(),
  lastName: z.string().min(1, "Last name is required").trim(),
  email: z.string().email("Invalid email address").trim().toLowerCase(),
  address: z.string().min(5, "Property address is required").trim(),
  details: z.string().min(10, "Please provide some property details").trim(),
});

export async function submitListingValuation(prevState: any, formData: FormData) {
  const result = valuationSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    address: formData.get("address"),
    details: formData.get("details"),
  });

  if (!result.success) {
    return { success: false, errors: result.error.flatten().fieldErrors };
  }

  const { firstName, lastName, email, address, details } = result.data;
  const name = `${firstName} ${lastName}`;
  const message = `Property Address: ${address}\n\nDetails: ${details}\n\nRequesting Property Valuation and Listing potential.`;

  const supabase = await createClient();
  
  const { error } = await supabase.from('leads').insert({
    name,
    email,
    message,
    source: 'website'
  } as any);

  if (error) {
    console.error("Valuation submission error:", error);
    return { success: false, serverError: "An error occurred while submitting your request. Please try again later." };
  }

  return { success: true };
}

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required").trim(),
  lastName: z.string().min(1, "Last name is required").trim(),
  email: z.string().email("Invalid email address").trim().toLowerCase(),
  purpose: z.string().min(1, "Purpose is required"),
  details: z.string().min(5, "Please provide some details").trim(),
});

export async function submitContactInquiry(prevState: any, formData: FormData) {
  const result = contactSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    purpose: formData.get("purpose"),
    details: formData.get("details"),
  });

  if (!result.success) {
    return { success: false, errors: result.error.flatten().fieldErrors };
  }

  const { firstName, lastName, email, purpose, details } = result.data;
  const name = `${firstName} ${lastName}`;
  const message = `Purpose: ${purpose}\n\nDetails: ${details}`;

  const supabase = await createClient();
  
  const { error } = await supabase.from('leads').insert({
    name,
    email,
    message,
    source: 'website'
  } as any);

  if (error) {
    console.error("Contact submission error:", error);
    return { success: false, serverError: "An error occurred while submitting your request. Please try again later." };
  }

  return { success: true };
}

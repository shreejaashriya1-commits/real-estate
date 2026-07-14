import { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Forgot Password | Haven Estate",
  description: "Reset your Haven Estate password.",
  robots: {
    index: false,
    follow: false,
  }
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}

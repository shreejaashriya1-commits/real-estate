import { Metadata } from "next";
import { ResetPasswordForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Reset Password | Haven Estate",
  description: "Create a new password for your Haven Estate account.",
  robots: {
    index: false,
    follow: false,
  }
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}

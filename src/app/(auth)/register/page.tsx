import { Metadata } from "next";
import { RegisterForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Create Account | Haven Estate",
  description: "Join Haven Estate.",
  robots: {
    index: false,
    follow: false,
  }
};

export default function RegisterPage() {
  return <RegisterForm />;
}

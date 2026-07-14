import { Metadata } from "next";
import { LoginForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Login | Haven Estate",
  description: "Sign in to your Haven Estate account.",
  robots: {
    index: false,
    follow: false,
  }
};

export default function LoginPage() {
  return <LoginForm />;
}

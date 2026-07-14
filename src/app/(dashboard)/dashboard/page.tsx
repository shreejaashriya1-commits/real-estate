import { redirect } from "next/navigation";
import { authServerService } from "@/features/auth/services/auth.server";

export default async function DashboardRoot() {
  const profile = (await authServerService.getProfile()) as { role?: string } | null;
  if (!profile) {
    redirect("/login");
  }

  // Redirect based on role
  if (profile.role === "agent" || profile.role === "admin") {
    redirect("/dashboard/seller");
  } else {
    redirect("/dashboard/buyer");
  }
}

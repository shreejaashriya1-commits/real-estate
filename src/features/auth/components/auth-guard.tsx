"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "../hooks/use-auth";
import { type AppRole } from "../types/auth.types";
import { routes } from "@/config/routes";

type AuthGuardProps = {
  children: React.ReactNode;
  allowedRoles?: AppRole[];
  requireAuth?: boolean;
};

/**
 * A client-side wrapper component that ensures the user is authenticated 
 * and optionally checks if they have a specific role before rendering.
 * Should ideally be combined with middleware protection where possible.
 */
export function AuthGuard({ 
  children, 
  allowedRoles,
  requireAuth = true 
}: AuthGuardProps) {
  const { user, role, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (requireAuth && !user) {
        // Not authenticated
        router.push(routes.login || "/login");
      } else if (requireAuth && allowedRoles && role && !allowedRoles.includes(role)) {
        // Authenticated but wrong role
        router.push(routes.dashboard || "/dashboard");
      }
    }
  }, [user, role, isLoading, requireAuth, allowedRoles, router]);

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (requireAuth && !user) {
    return null;
  }

  if (requireAuth && allowedRoles && role && !allowedRoles.includes(role)) {
    return null;
  }

  return <>{children}</>;
}

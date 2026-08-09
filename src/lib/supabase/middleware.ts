import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/types/database";

// Define protected and auth routes
const PROTECTED_ROUTES = ["/dashboard", "/favorites", "/inquiries", "/settings"];
const AUTH_ROUTES = ["/login", "/register", "/forgot-password", "/reset-password"];

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  }
  if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const supabase = createServerClient<Database>(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  let user = null;
  try {
      const { data, error } = await supabase.auth.getUser();
      if (!error && data?.user) {
          user = data.user;
      }
  } catch {}

  const url = request.nextUrl.clone();
  const isProtectedRoute = PROTECTED_ROUTES.some(route => url.pathname.startsWith(route));
  const isAuthRoute = AUTH_ROUTES.some(route => url.pathname.startsWith(route));

  if (isProtectedRoute && !user) {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (isAuthRoute && user) {
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  // Role-based routing in dashboard sub-paths
  if (user && isProtectedRoute && url.pathname.startsWith("/dashboard/")) {
    const { data: profile } = (await supabase.from('profiles').select('role').eq('auth_user_id', user.id).single()) as { data: { role: string } | null, error: unknown };
    if (profile) {
      if (profile.role === "agent" || profile.role === "admin") {
        if (url.pathname.startsWith("/dashboard/buyer")) {
          url.pathname = "/dashboard/seller";
          return NextResponse.redirect(url);
        }
      } else {
        if (url.pathname.startsWith("/dashboard/seller")) {
          url.pathname = "/dashboard/buyer";
          return NextResponse.redirect(url);
        }
      }
    }
  }

  return supabaseResponse;
}

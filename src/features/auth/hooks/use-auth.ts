"use client";

import { useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { type User, type Session } from "@supabase/supabase-js";
import { type Profile, type AppRole, type AuthContextProps } from "../types/auth.types";
import { authService } from "../services/auth.service";

/**
 * Hook to consume current auth state across client components.
 */
export function useAuth(): AuthContextProps {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const profileRef = useRef<Profile | null>(null);

  useEffect(() => {
    const supabase = createClient();

    // 1. Get initial session
    const initializeAuth = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);

        if (user) {
          const fetchedProfile = (await authService.getProfile()) as Profile | null;
          setProfile(fetchedProfile);
          profileRef.current = fetchedProfile;
          setRole(fetchedProfile?.role ?? null);
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, currentSession) => {
        setSession(currentSession);
        setUser(currentSession?.user ?? null);

        if (currentSession?.user) {
          // If we just signed in, fetch the profile
          // Prevent unnecessary refetches if profile matches
          if (!profileRef.current || profileRef.current.auth_user_id !== currentSession.user.id) {
            const fetchedProfile = (await authService.getProfile()) as Profile | null;
            setProfile(fetchedProfile);
            profileRef.current = fetchedProfile;
            setRole(fetchedProfile?.role ?? null);
          }
        } else {
          setProfile(null);
          profileRef.current = null;
          setRole(null);
        }
        setIsLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    setIsLoading(true);
    try {
      await authService.signOut();
      // State will update via the onAuthStateChange listener
    } finally {
      setIsLoading(false);
    }
  };

  return {
    user,
    profile,
    session,
    role,
    isLoading,
    signOut,
  };
}

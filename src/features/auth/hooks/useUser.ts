import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

export type UserRole = 'guest' | 'user' | 'admin';

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('guest');
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // 1. INITIAL SESSION CHECK
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        setUser(session.user);
        setRole('user'); // Optimistic default
        await fetchRole(session.user.id);
      } else {
        setRole('guest');
        setIsLoading(false);
      }
    };

    checkSession();

    // 2. LISTEN FOR AUTH CHANGES
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser(session.user);
        setRole('user'); 
        await fetchRole(session.user.id);
        router.refresh(); 
      } else {
        setUser(null);
        setRole('guest');
        setIsLoading(false);
        router.refresh();
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [router]);

  // FETCH ROLE FROM DB
  const fetchRole = async (userId: string) => {
    try {
      // FIX: Use maybeSingle() to avoid throwing errors if row is missing (race condition)
      const { data, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
         // Only log real errors, ignore "Row not found" which is common during signup
         if (error.code !== 'PGRST116') {
             console.error("Profile fetch error:", error.message);
         }
      }

      // STRICT UPDATE
      if (data && data.role) {
        setRole(data.role as UserRole);
      }
      
    } catch (error) {
      console.error("Profile fetch exception:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setRole('guest');
    setUser(null);
    router.push('/');
    router.refresh();
  };

  return {
    user,
    role,
    isLoading,
    logout,
  };
}
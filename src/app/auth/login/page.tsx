'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Fingerprint, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';
import { supabase } from '@/lib/supabase/client';
import { LoginSuccessModal } from '@/components/modals/LoginSuccessModal';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get('next'); 

  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // --- 1. MANUAL LOGIN ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // A. Authenticate
    const { data: { user }, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !user) {
      heistToast.error("Access Denied: Invalid credentials.");
      setIsLoading(false);
      return;
    }

    // B. CRITICAL: Fetch Profile Role (Retry Logic)
    let userRole = 'user';
    let attempts = 0;
    
    while (attempts < 3) {
      const { data } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();
      
      if (data?.role) {
        userRole = data.role;
        break;
      }
      // Wait 500ms and try again (in case Trigger is slow)
      await new Promise(r => setTimeout(r, 500));
      attempts++;
    }

    // Sync cookies
    router.refresh();

    if (userRole === 'admin') {
      // SCENARIO 1: ADMIN -> Go to HQ
      heistToast.success("Command Access Granted.");
      router.push('/admin/dashboard');
    } else {
      // SCENARIO 2: USER -> Show Modal
      setIsLoading(false);
      setShowSuccessModal(true); 
    }
  };

  // --- 2. GOOGLE LOGIN ---
  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    const redirectUrl = new URL(`${window.location.origin}/auth/callback`);
    if (next) redirectUrl.searchParams.set('next', next);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl.toString(),
      },
    });

    if (error) {
      heistToast.error("Biometric Scan Failed.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground transition-colors duration-300">
      
      <LoginSuccessModal isOpen={showSuccessModal} />

      {/* LEFT: VISUAL */}
      <div className="hidden lg:flex w-1/2 bg-heist-dark items-center justify-center relative overflow-hidden border-r border-border-color">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000')] bg-cover bg-center opacity-20 grayscale" />
        <div className="relative z-10 text-center text-foreground px-12 space-y-6">
          <div className="inline-block p-4 rounded-full bg-heist-red/20 border border-heist-red/50 animate-pulse backdrop-blur-sm">
             <Fingerprint className="w-12 h-12 text-heist-red" />
          </div>
          <h1 className="text-6xl font-display uppercase tracking-tighter">
            Identify <span className="text-heist-red">Yourself</span>
          </h1>
          <p className="text-xl text-foreground/60 max-w-md mx-auto">
            The vault opens only for the family. Secure connection established.
          </p>
        </div>
      </div>

      {/* RIGHT: FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-display uppercase text-foreground">Access Terminal</h2>
            <p className="text-foreground/50 text-sm">Enter your credentials to proceed.</p>
          </div>

          <div className="space-y-6">
            
            <button
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading}
              className="w-full flex items-center justify-center gap-3 bg-card-bg border border-border-color hover:border-heist-red hover:bg-heist-red/5 text-foreground py-3 rounded-md transition-all duration-300 font-bold text-sm uppercase tracking-wide group"
            >
              {isGoogleLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span>Biometric Access (Google)</span>
                </>
              )}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border-color" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-foreground/50">Or Manual Entry</span>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <Input 
                label="Codename (Email)" 
                type="email" 
                placeholder="tokyo@heist.ke" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              
              <div className="relative">
                <Input 
                  label="Passcode" 
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[34px] text-foreground/50 hover:text-heist-red transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              <div className="flex justify-end">
                <Link href="#" className="text-xs text-heist-red hover:underline font-bold uppercase tracking-wide">
                  Forgot credentials?
                </Link>
              </div>

              <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                <Lock className="w-4 h-4 mr-2" /> Authenticate
              </Button>
            </form>
          </div>

          <div className="text-center text-foreground/50 text-sm border-t border-border-color pt-6">
            Not part of the plan yet?{' '}
            <Link href="/auth/register" className="text-heist-gold font-bold hover:underline uppercase tracking-wide ml-1">
              Join the Crew
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <LoginContent />
    </Suspense>
  );
}
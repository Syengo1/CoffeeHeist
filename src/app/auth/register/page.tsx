'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus, ShieldCheck, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';
import { supabase } from '@/lib/supabase/client';

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  
  // Password Visibility State
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // --- 1. EMAIL REGISTRATION ---
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      heistToast.error("Security Mismatch: Passcodes do not match.");
      return;
    }

    setIsLoading(true);

    const { error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          full_name: formData.fullName,
        },
        // IMPORTANT: Point to the callback route we just created
        emailRedirectTo: `${window.location.origin}/auth/callback`, 
      }
    });

    if (error) {
      heistToast.error(error.message);
      setIsLoading(false);
    } else {
      heistToast.success("Protocol Initiated.");
      // REDIRECT TO THE WAITING ROOM
      router.push('/auth/verify'); 
    }
  };;

  // --- 2. GOOGLE OAUTH ---
  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      heistToast.error("Biometric Scan Failed.");
      setIsGoogleLoading(false);
    }
    // Note: No need to set loading false on success, as it redirects away
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground transition-colors duration-300">
      
      {/* LEFT: VISUAL (The Recruitment Poster) */}
      <div className="hidden lg:flex w-1/2 bg-heist-red items-center justify-center relative overflow-hidden border-r border-border-color">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555529733-0e670560f7e1?q=80&w=2000')] bg-cover bg-center mix-blend-multiply opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <div className="relative z-10 text-center text-white px-12 space-y-6">
          <div className="inline-block p-4 rounded-full bg-white/10 border border-white/20 animate-bounce backdrop-blur-md">
             <ShieldCheck className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-6xl font-display uppercase tracking-tighter drop-shadow-lg">
            Join The <span className="text-black">Crew</span>
          </h1>
          <p className="text-xl opacity-90 max-w-md mx-auto font-light leading-relaxed">
            "The most important thing is not the money. It's the message."
            <br/><span className="text-sm font-bold uppercase tracking-widest opacity-70">- The Professor</span>
          </p>
        </div>
      </div>

      {/* RIGHT: FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-display uppercase text-foreground">Create Dossier</h2>
            <p className="text-foreground/50 text-sm">Initiate your protocol to join the resistance.</p>
          </div>

          <div className="space-y-6">
            
            {/* GOOGLE BUTTON */}
            <button
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading}
              className="w-full flex items-center justify-center gap-3 bg-card-bg border border-border-color hover:border-heist-red hover:bg-heist-red/5 text-foreground py-3 rounded-md transition-all duration-300 font-bold text-sm uppercase tracking-wide group"
            >
              {isGoogleLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {/* Google SVG Icon */}
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span>Use Biometrics (Google)</span>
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

            {/* MANUAL FORM */}
            <form onSubmit={handleRegister} className="space-y-5">
              <Input 
                label="Full Alias (Name)" 
                placeholder="Andrés de Fonollosa" 
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                required 
              />
              <Input 
                label="Secure Email" 
                type="email" 
                placeholder="berlin@heist.ke" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required 
              />
              
              {/* Password with Toggle */}
              <div className="relative">
                <Input 
                  label="Passcode" 
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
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

              {/* Confirm Password with Toggle */}
              <div className="relative">
                <Input 
                  label="Confirm Passcode" 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  required 
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-[34px] text-foreground/50 hover:text-heist-red transition-colors focus:outline-none"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                <UserPlus className="w-4 h-4 mr-2" /> Initiate Protocol
              </Button>
            </form>
          </div>

          <div className="text-center text-foreground/50 text-sm border-t border-border-color pt-6">
            Already have clearance?{' '}
            <Link href="/auth/login" className="text-heist-gold font-bold hover:underline uppercase tracking-wide ml-1">
              Access Terminal
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
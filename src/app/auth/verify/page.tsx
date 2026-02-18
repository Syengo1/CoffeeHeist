'use client';

import Link from 'next/link';
import { Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card-bg border border-border-color rounded-xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden">
        
        {/* Background Radar Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-heist-red/5 via-transparent to-transparent animate-pulse" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-heist-red/10 rounded-full flex items-center justify-center mb-4 border border-heist-red/20">
            <Mail className="w-10 h-10 text-heist-red animate-bounce" />
          </div>
          
          <h1 className="text-3xl font-display uppercase text-foreground">
            Verify <span className="text-heist-red">Frequency</span>
          </h1>
          
          <p className="text-foreground/60 text-sm leading-relaxed">
            A secure confirmation link has been transmitted to your inbox. 
            You must verify your identity to access the dossier.
          </p>

          <div className="bg-foreground/5 border border-border-color p-4 rounded-lg w-full text-xs text-foreground/50 font-mono mt-4">
            STATUS: Awaiting Signal...
            <br />
            PROTOCOL: Email Verification
          </div>
        </div>

        <div className="relative z-10 pt-4">
          <Link href="/auth/login">
            <Button variant="outline" className="w-full gap-2">
              Return to Terminal <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <p className="text-xs text-foreground/40 mt-4">
            Didn't receive the signal? Check your spam folder or wait 60 seconds for satellite realignment.
          </p>
        </div>

      </div>
    </div>
  );
}
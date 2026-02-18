import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-heist-dark flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-heist-dark to-heist-dark z-0" />

      <div className="relative z-10 space-y-6 max-w-lg">
        <div className="w-24 h-24 bg-red-600/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
          <AlertTriangle className="w-12 h-12 text-heist-red" />
        </div>
        
        <h1 className="text-9xl font-display text-white opacity-20 select-none">404</h1>
        
        <h2 className="text-3xl font-display uppercase text-white">
          Wrong <span className="text-heist-red">Turn</span>
        </h2>
        
        <p className="text-gray-400 text-lg">
          You've wandered into a restricted zone. The vault is sealed and the police are on their way.
        </p>

        <div className="pt-8">
          <Link href="/">
            <Button size="lg" variant="primary">
              Escape to Safety (Home)
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, User, LayoutDashboard, History, 
  Settings, ArrowLeft, Shield, Menu, X, ShieldAlert 
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useUser } from '@/features/auth/hooks/useUser';
import { LogoutModal } from '@/components/modals/LogoutModal';
import { heistToast } from '@/lib/toast';
import { ShutdownSequence } from '@/components/modals/ShutdownSequence';
import { ThemeToggle } from './ThemeToggle';

export function ProfileNavbar() {
  const pathname = usePathname();
  const { logout, user, role } = useUser(); // Get Role
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const confirmLogout = async () => {
    setIsShuttingDown(true); 
    setTimeout(async () => {
      await logout();
    }, 2600);
  };

  const navLinks = [
    { name: 'Overview', href: '/profile', icon: LayoutDashboard },
    { name: 'Mission History', href: '/profile/history', icon: History },
    { name: 'Settings', href: '/profile/settings', icon: Settings },
  ];

  return (
    <>
      <ShutdownSequence isShuttingDown={isShuttingDown} />
      
      <LogoutModal 
        isOpen={isLogoutModalOpen} 
        onClose={() => setIsLogoutModalOpen(false)} 
        onConfirm={confirmLogout} 
      />

      <header className="fixed top-0 w-full z-50 bg-background/80 border-b border-border-color backdrop-blur-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* LEFT: ADMIN SENSITIVE BUTTON */}
            <div className="flex items-center gap-6">
              {role === 'admin' ? (
                // ADMIN: RETURN TO DASHBOARD
                <Link href="/admin/dashboard">
                  <Button variant="ghost" size="sm" className="text-heist-red hover:text-foreground gap-2 pl-0 uppercase tracking-widest font-bold">
                    <LayoutDashboard className="w-4 h-4" /> Return to Command
                  </Button>
                </Link>
              ) : (
                // USER: RETURN TO HOME
                <Link href="/">
                  <Button variant="ghost" size="sm" className="text-foreground/60 hover:text-foreground gap-2 pl-0">
                    <ArrowLeft className="w-4 h-4" /> Return to Base
                  </Button>
                </Link>
              )}
              
              <div className="h-6 w-[1px] bg-border-color hidden md:block" />
              
              <div className="hidden md:flex items-center gap-2">
                 {role === 'admin' ? (
                    <>
                        <ShieldAlert className="w-5 h-5 text-heist-red" />
                        <span className="font-display uppercase tracking-widest text-foreground text-sm">
                            Mastermind Access
                        </span>
                    </>
                 ) : (
                    <>
                        <Shield className="w-5 h-5 text-heist-gold" />
                        <span className="font-display uppercase tracking-widest text-foreground text-sm">
                            Operative Dossier
                        </span>
                    </>
                 )}
              </div>
            </div>

            {/* CENTER: NAV LINKS */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link key={link.name} href={link.href}>
                    <div className={`
                      relative px-4 py-2 rounded-md flex items-center gap-2 transition-all duration-300
                      ${isActive ? 'text-heist-red bg-heist-red/10' : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'}
                    `}>
                      <link.icon className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">{link.name}</span>
                      {isActive && (
                        <motion.div 
                          layoutId="profile-nav"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-heist-red" 
                        />
                      )}
                    </div>
                  </Link>
                );
              })}
            </nav>

            {/* RIGHT: IDENTITY */}
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="text-right hidden lg:block">
                <p className="text-xs text-heist-gold font-mono uppercase">Status: Active</p>
                <p className="text-[10px] text-foreground/50 font-mono truncate max-w-[150px]">
                  {user?.email}
                </p>
              </div>
              
              <div className={`hidden sm:flex h-8 w-8 rounded-full border flex items-center justify-center
                 ${role === 'admin' ? 'bg-heist-red text-white border-heist-red' : 'bg-heist-red/20 border-heist-red/50 text-heist-red'}
              `}>
                <User className="w-4 h-4" />
              </div>

              <ThemeToggle />

              <button 
                onClick={() => setIsLogoutModalOpen(true)}
                className="p-2 text-foreground/50 hover:text-red-500 transition-colors hidden sm:block"
                title="Disengage"
              >
                <LogOut className="w-5 h-5" />
              </button>

              <div className="flex md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 rounded-md text-foreground/80 hover:text-heist-red transition-colors"
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ... (Keep Mobile Drawer exactly as is, logic is fine) ... */}
        {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border-color bg-background overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-2">
                <div className="flex items-center gap-3 p-3 bg-foreground/5 rounded-lg mb-4 border border-border-color">
                   <div className="h-10 w-10 rounded-full bg-heist-red/20 border border-heist-red/50 flex items-center justify-center text-heist-red">
                      <User className="w-5 h-5" />
                   </div>
                   <div className="overflow-hidden">
                      <p className="text-xs text-heist-gold font-mono uppercase font-bold">Operative</p>
                      <p className="text-xs text-foreground/60 font-mono truncate">{user?.email}</p>
                   </div>
                </div>
                {navLinks.map((link) => (
                    <Link key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all text-foreground/70 hover:bg-foreground/5 hover:text-foreground">
                      <link.icon className="w-4 h-4" />
                      {link.name}
                    </Link>
                ))}
                
                {/* Admin Mobile Link */}
                {role === 'admin' && (
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider bg-heist-red/10 text-heist-red border border-heist-red/20">
                        <LayoutDashboard className="w-4 h-4" />
                        Return to Command
                    </Link>
                )}

                <div className="pt-4 mt-4 border-t border-border-color">
                  <Button onClick={() => { setIsMobileMenuOpen(false); setIsLogoutModalOpen(true); }} variant="outline" className="w-full justify-start text-red-500 border-red-500/30 hover:bg-red-500/10">
                    <LogOut className="w-4 h-4 mr-2" /> Disengage Protocol
                  </Button>
                </div>
              </div>
            </motion.div>
        )}
      </header>
    </>
  );
}
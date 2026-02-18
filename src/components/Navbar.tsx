'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, LogOut, Briefcase, LayoutDashboard, ShieldAlert } from 'lucide-react'; // Added Icons
import { Button } from '@/components/ui/Button';
import { useUser } from '@/features/auth/hooks/useUser';
import { useCartStore } from '@/features/cart/store/cartStore';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { role, isLoading, logout } = useUser();
  const { items, toggleCart } = useCartStore();

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  // 1. THE CLOAKING DEVICE
  if (pathname.startsWith('/admin') || pathname.startsWith('/profile')) {
    return null;
  }

  // 2. NAVIGATION LINKS (Fixed Logic)
  const links = {
    guest: [
      { name: 'Base', href: '/' },
      { name: 'The Loot', href: '/menu' },
      { name: 'Intel', href: '/reviews' },
      { name: 'Recruitment', href: '/careers', icon: Briefcase },
    ],
    user: [
      { name: 'Base', href: '/' },
      { name: 'The Loot', href: '/menu' },
      { name: 'Intel', href: '/reviews' },
      { name: 'Recruitment', href: '/careers', icon: Briefcase },
      { name: 'My Dossier', href: '/profile' },
    ],
    admin: [
      { name: 'HQ Dashboard', href: '/admin/dashboard', icon: LayoutDashboard }, // Link back to Admin
      { name: 'Base', href: '/' },
      { name: 'The Loot', href: '/menu' },
    ]
  };

  // 3. DETERMINE LINKS BASED ON ROLE
  let navLinks = links.guest;
  if (role === 'user') navLinks = links.user;
  if (role === 'admin') navLinks = links.admin;

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-border-color bg-background/80 backdrop-blur-xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* BRAND IDENTITY */}
          <Link href="/" className="flex-shrink-0 group">
            <span className="font-display text-2xl uppercase tracking-tighter text-foreground transition-colors duration-300 group-hover:text-heist-red flex items-center gap-1">
              Coffee <span className="text-heist-red group-hover:text-foreground transition-colors duration-300">Heist</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="relative group px-3 py-2"
                  >
                    <span className={`text-sm font-bold uppercase tracking-widest transition-colors flex items-center gap-2 ${
                      isActive ? 'text-heist-red' : 'text-foreground/70 group-hover:text-heist-red'
                    }`}>
                      {/* Show Dashboard Icon for Admin */}
                      {link.name === 'HQ Dashboard' && <LayoutDashboard className="w-4 h-4" />}
                      {link.name}
                    </span>
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-heist-red transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            
            {/* Show Cart for User/Guest, Hide for Admin */}
            {role !== 'admin' && (
              <button 
                onClick={toggleCart}
                className="relative group p-2 text-foreground/80 hover:text-heist-red transition-colors"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-heist-red rounded-full animate-bounce-subtle">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {/* ADMIN BADGE (If Admin) */}
            {role === 'admin' && (
               <div className="px-3 py-1 border border-heist-gold/30 bg-heist-gold/10 rounded text-[10px] font-bold text-heist-gold uppercase tracking-widest flex items-center gap-2 animate-pulse">
                 <ShieldAlert className="w-3 h-3" /> Mastermind
               </div>
            )}

            {isLoading ? (
              <div className="w-24 h-10 bg-white/5 animate-pulse rounded" />
            ) : role === 'guest' ? (
              <div className="flex gap-3">
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm" className="hover:text-heist-red">Login</Button>
                </Link>
                <Link href="/auth/register">
                  <Button variant="primary" size="sm">Join The Crew</Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                 <Button onClick={logout} variant="outline" size="sm" className="gap-2 border-border-color hover:border-heist-red">
                   <LogOut className="w-4 h-4" /> Logout
                 </Button>
              </div>
            )}
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="-mr-2 flex md:hidden gap-4 items-center">
            {role !== 'admin' && (
              <button onClick={toggleCart} className="relative text-foreground/80">
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-heist-red rounded-full text-[10px] text-white flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-foreground/80 hover:text-heist-red focus:outline-none transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-20 left-0 w-full bg-background border-t border-border-color overflow-hidden flex flex-col z-40"
          >
            <div className="px-4 pt-6 pb-6 space-y-2 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-4 px-4 py-4 rounded-lg text-lg font-display uppercase tracking-wider transition-all ${
                    pathname === link.href 
                      ? 'bg-heist-red/10 text-heist-red border-l-4 border-heist-red' 
                      : 'text-foreground/70 hover:bg-white/5 hover:text-foreground'
                  }`}
                >
                  {link.icon && <link.icon className="w-5 h-5" />}
                  {link.name}
                </Link>
              ))}
              
              <div className="my-6 border-t border-border-color" />

              <div className="flex justify-between items-center px-4 py-2">
                 <span className="text-sm font-bold uppercase text-gray-500">System Theme</span>
                 <ThemeToggle />
              </div>

              <div className="mt-8 space-y-3 px-2">
                {role === 'guest' ? (
                  <>
                    <Link href="/auth/login" className="block w-full">
                      <Button variant="ghost" className="w-full justify-start border border-border-color" size="lg">Identify (Login)</Button>
                    </Link>
                    <Link href="/auth/register" className="block w-full">
                      <Button variant="primary" className="w-full" size="lg">Join The Crew</Button>
                    </Link>
                  </>
                ) : (
                  <Button onClick={logout} variant="outline" className="w-full gap-2" size="lg">
                    <LogOut className="w-5 h-5" /> Abort Session
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
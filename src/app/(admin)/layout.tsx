'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  Radio, 
  LogOut, 
  Settings, 
  Briefcase, 
  MessageSquare,
  ExternalLink,
  Shield,
  Megaphone
} from 'lucide-react';
import { useUser } from '@/features/auth/hooks/useUser';
import { ThemeToggle } from '@/components/ThemeToggle'; // Import the Toggle

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { logout } = useUser();

  const menuItems = [
    { name: 'Surveillance (Dash)', icon: LayoutDashboard, href: '/admin/dashboard' },
    { name: 'Live Operations', icon: Radio, href: '/admin/orders' },
    { name: 'Menu Arsenal', icon: UtensilsCrossed, href: '/admin/menu' },
    { name: 'Propaganda (Deals)', icon: Megaphone, href: '/admin/promotions' },
    { name: 'Wiretap (Reviews)', icon: MessageSquare, href: '/admin/reviews' },
    { name: 'Recruitment Ops', icon: Briefcase, href: '/admin/careers' },
    { name: 'System Config', icon: Settings, href: '/admin/settings' },
  ];

  return (
    // CHANGED: Use semantic 'bg-background' and 'text-foreground' instead of hardcoded hex colors
    <div className="flex min-h-screen bg-background text-foreground font-sans transition-colors duration-300">
      
      {/* 1. THE SIDEBAR (Command Strip) */}
      <aside className="w-64 border-r border-border-color bg-card-bg hidden md:flex flex-col sticky top-0 h-screen transition-colors duration-300">
        
        {/* Header with Theme Toggle */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-border-color">
          <div className="flex items-center gap-2">
             <Shield className="w-6 h-6 text-heist-red" />
             <span className="font-display text-xl uppercase tracking-tighter text-foreground leading-none">
               HQ <span className="text-heist-red">Control</span>
             </span>
          </div>
          {/* Added Toggle Here */}
          <div className="scale-75 origin-right">
            <ThemeToggle />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 px-3 py-3 rounded-md transition-all duration-200 border border-transparent ${
                  isActive 
                    ? 'bg-heist-red/10 text-foreground border-heist-red/20 shadow-sm' 
                    : 'hover:bg-foreground/5 hover:text-foreground text-foreground/70'
                }`}
              >
                <item.icon className={`w-4 h-4 transition-colors ${isActive ? 'text-heist-red' : 'text-foreground/50 group-hover:text-heist-red'}`} />
                <span className="font-bold text-xs tracking-wider uppercase">{item.name}</span>
                {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-heist-red animate-pulse" />}
              </Link>
            );
          })}
        </nav>

        {/* 3. TACTICAL FOOTER (View Site + Logout) */}
        <div className="p-4 border-t border-border-color space-y-3 bg-foreground/5">
          
          {/* VIEW SITE BUTTON */}
          <Link href="/" target="_blank" className="block">
            <button className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-heist-gold/10 text-heist-gold border border-heist-gold/20 hover:bg-heist-gold hover:text-black transition-all duration-300 group">
              <span className="font-bold text-xs tracking-wider uppercase flex items-center gap-2">
                <ExternalLink className="w-3 h-3" /> View Site
              </span>
            </button>
          </Link>

          {/* LOGOUT BUTTON */}
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-foreground/60 hover:text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-bold text-xs tracking-wide uppercase">End Shift</span>
          </button>
        </div>
      </aside>

      {/* 2. THE MAIN FEED (Content Area) */}
      <main className="flex-1 overflow-y-auto bg-background transition-colors duration-300">
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // <--- Import this
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Radio, ShieldCheck } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();
  const [hoveredContact, setHoveredContact] = useState<string | null>(null);

  // 1. THE CLOAKING DEVICE: Hide Footer in Admin Panel
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="relative bg-background border-t border-border-color transition-colors duration-300 pt-16 pb-12 overflow-hidden">
      
      {/* 1. THE LASERWIRE BORDER */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-heist-red/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* BRAND IDENTITY */}
          <div className="space-y-6">
            <Link href="/" className="block group">
              <h2 className="text-3xl font-display uppercase text-foreground transition-colors duration-300 flex items-center gap-2">
                Coffee <span className="text-heist-red group-hover:animate-pulse">Heist</span>
              </h2>
            </Link>
            <p className="text-foreground/70 text-sm leading-relaxed max-w-xs">
              Kilimani's headquarters for premium blends and tactical dining. 
              <br />
              <span className="font-bold text-heist-red text-xs uppercase tracking-widest mt-2 block">
                // Join the resistance
              </span>
            </p>
          </div>

          {/* OPERATIONS (Links) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-6 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-heist-red" /> Operations
            </h3>
            <ul className="space-y-3 text-foreground/70 text-sm">
              {[
                { name: 'The Loot (Menu)', href: '/menu' },
                { name: 'Secure A Table', href: '/reservations' },
                { name: 'Join The Crew', href: '/careers' },
                { name: 'Public Intel', href: '/reviews' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="hover:text-heist-red hover:pl-2 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-heist-red rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* THE HIDEOUT (Contact + Easter Eggs) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-6 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-heist-red" /> The Hideout
            </h3>
            <ul className="space-y-4 text-foreground/70 text-sm">
              <li 
                className="flex items-start gap-3 cursor-crosshair group"
                onMouseEnter={() => setHoveredContact('address')}
                onMouseLeave={() => setHoveredContact(null)}
              >
                <MapPin className="w-5 h-5 text-heist-red flex-shrink-0 group-hover:animate-bounce" />
                <span className="transition-all duration-300">
                  {hoveredContact === 'address' ? (
                     <span className="text-heist-red font-mono font-bold tracking-tight">
                       SAFEHOUSE COORDINATES LOCKED
                     </span>
                  ) : (
                    <span>Adlife Plaza, Kilimani<br />Nairobi, Kenya</span>
                  )}
                </span>
              </li>

              <li 
                className="flex items-center gap-3 cursor-crosshair group"
                onMouseEnter={() => setHoveredContact('phone')}
                onMouseLeave={() => setHoveredContact(null)}
              >
                <Phone className="w-5 h-5 text-heist-red group-hover:animate-shake" />
                <span className="transition-all duration-300">
                  {hoveredContact === 'phone' ? (
                     <span className="text-heist-red font-mono font-bold tracking-tight">
                       SECURE LINE ACTIVE...
                     </span>
                  ) : (
                    <span>+254 7XX XXX XXX</span>
                  )}
                </span>
              </li>

              <li className="flex items-center gap-3 group">
                <Mail className="w-5 h-5 text-heist-red group-hover:text-heist-gold transition-colors" />
                <span className="group-hover:text-foreground transition-colors">professor@coffeeheist.ke</span>
              </li>
            </ul>
          </div>

          {/* FREQUENCIES (Socials) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-6 flex items-center gap-2">
              <Radio className="w-4 h-4 text-heist-red" /> Frequencies
            </h3>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Facebook, href: '#' },
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-foreground/5 rounded-xl border border-transparent hover:border-heist-red/30 hover:bg-heist-red/10 hover:text-heist-red transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="border-t border-border-color pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-foreground/50 font-mono">
          
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center">
            <p>&copy; 2025 Coffee Heist Kenya.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-heist-red transition-colors">Privacy Protocol</a>
              <a href="#" className="hover:text-heist-red transition-colors">Terms of Engagement</a>
            </div>
          </div>

          {/* SIGNATURE */}
          <motion.div 
            initial={{ opacity: 0.5 }}
            whileHover={{ opacity: 1, scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <span className="hidden md:inline-block w-8 h-[1px] bg-border-color"></span>
            <a 
              href="https://twitter.com/syengo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-1.5 uppercase tracking-widest text-[10px]"
            >
              Orchestrated by 
              <span className="font-bold text-foreground group-hover:text-heist-gold transition-colors duration-300 relative">
                Syengo
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-heist-gold group-hover:w-full transition-all duration-300"></span>
              </span>
            </a>
            <span className="hidden md:inline-block w-8 h-[1px] bg-border-color"></span>
          </motion.div>

        </div>
      </div>
    </footer>
  );
}
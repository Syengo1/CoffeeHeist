'use client';

import { motion, AnimatePresence, Variants } from 'framer-motion'; // 1. Import Variants
import { useRouter } from 'next/navigation';
import { User, Map, Coffee } from 'lucide-react';

interface LoginSuccessModalProps {
  isOpen: boolean;
}

export function LoginSuccessModal({ isOpen }: LoginSuccessModalProps) {
  const router = useRouter();

  const handleNavigation = (path: string) => {
    router.push(path);
    router.refresh();
  };

  // 2. Explicitly type this object as 'Variants' to fix the TS Error
  const draw: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => {
      const delay = 0.5 + i * 0.5;
      return {
        pathLength: 1,
        opacity: 1,
        transition: {
          pathLength: { delay, type: "spring", duration: 1.5, bounce: 0 },
          opacity: { delay, duration: 0.01 }
        }
      };
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          
          {/* 1. BACKDROP */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="absolute inset-0 bg-[#050505]/95 backdrop-blur-md"
          />

          {/* 2. THE MAP CONTAINER */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="relative w-full max-w-2xl bg-[#111] border-2 border-heist-gold/30 p-1 rounded-xl shadow-[0_0_100px_rgba(234,179,8,0.1)] overflow-hidden"
          >
            {/* Blueprint Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
            
            <div className="relative z-10 flex flex-col items-center p-8 min-h-[500px]">
              
              {/* HEADER: YOU ARE HERE */}
              <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-8"
              >
                <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-500 border border-green-500/20 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2 animate-pulse">
                  <div className="w-2 h-2 bg-green-500 rounded-full" /> Identity Verified
                </div>
                <h2 className="text-3xl font-display uppercase text-white tracking-widest">
                  Choose Your <span className="text-heist-gold">Path</span>
                </h2>
              </motion.div>

              {/* THE SVG MAP LAYER */}
              <div className="absolute inset-0 top-32 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 600 400">
                  {/* Center Start Point */}
                  <circle cx="300" cy="20" r="6" fill="#EAB308" />
                  
                  {/* Path to Left (Menu) */}
                  <motion.path
                    d="M 300 20 Q 150 20 150 150"
                    fill="transparent"
                    stroke="#EAB308"
                    strokeWidth="2"
                    strokeDasharray="10 10"
                    variants={draw}
                    custom={0}
                    initial="hidden"
                    animate="visible"
                  />

                  {/* Path to Middle (Home) */}
                  <motion.path
                    d="M 300 20 L 300 150"
                    fill="transparent"
                    stroke="#EAB308"
                    strokeWidth="2"
                    strokeDasharray="10 10"
                    variants={draw}
                    custom={1}
                    initial="hidden"
                    animate="visible"
                  />

                  {/* Path to Right (Profile) */}
                  <motion.path
                    d="M 300 20 Q 450 20 450 150"
                    fill="transparent"
                    stroke="#EAB308"
                    strokeWidth="2"
                    strokeDasharray="10 10"
                    variants={draw}
                    custom={0.5}
                    initial="hidden"
                    animate="visible"
                  />
                </svg>
              </div>

              {/* DESTINATIONS ROW */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-auto pt-24">
                
                {/* 1. THE LOOT (Left) */}
                <motion.button
                  onClick={() => handleNavigation('/menu')}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="group relative bg-[#1a1a1a] border border-white/10 hover:border-heist-gold p-6 rounded-xl flex flex-col items-center gap-4 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(234,179,8,0.2)]"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-heist-gold text-black font-bold flex items-center justify-center rounded-full text-xs">
                    X
                  </div>
                  <Coffee className="w-10 h-10 text-gray-500 group-hover:text-heist-gold transition-colors" />
                  <div className="text-center">
                    <h3 className="font-display uppercase text-white tracking-widest text-lg">The Loot</h3>
                    <p className="text-xs text-gray-500 font-mono">Inspect Inventory</p>
                  </div>
                </motion.button>

                {/* 2. BASE (Center) */}
                <motion.button
                  onClick={() => handleNavigation('/')}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="group relative bg-[#1a1a1a] border border-white/10 hover:border-heist-red p-6 rounded-xl flex flex-col items-center gap-4 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(229,9,20,0.2)]"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-heist-red text-white font-bold flex items-center justify-center rounded-full text-xs">
                    X
                  </div>
                  <Map className="w-10 h-10 text-gray-500 group-hover:text-heist-red transition-colors" />
                  <div className="text-center">
                    <h3 className="font-display uppercase text-white tracking-widest text-lg">Base</h3>
                    <p className="text-xs text-gray-500 font-mono">Return to HQ</p>
                  </div>
                </motion.button>

                {/* 3. DOSSIER (Right) */}
                <motion.button
                  onClick={() => handleNavigation('/profile')}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                  className="group relative bg-[#1a1a1a] border border-white/10 hover:border-blue-500 p-6 rounded-xl flex flex-col items-center gap-4 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-blue-500 text-white font-bold flex items-center justify-center rounded-full text-xs">
                    X
                  </div>
                  <User className="w-10 h-10 text-gray-500 group-hover:text-blue-500 transition-colors" />
                  <div className="text-center">
                    <h3 className="font-display uppercase text-white tracking-widest text-lg">Dossier</h3>
                    <p className="text-xs text-gray-500 font-mono">View Identity</p>
                  </div>
                </motion.button>

              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
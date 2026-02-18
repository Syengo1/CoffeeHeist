'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ArrowRight, Target, Brain, Shield, Zap, Lock, Siren, LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { heistToast } from '@/lib/toast';

// 1. DEFINE THE TYPE MANUALLY TO FIX THE ERROR
interface Mission {
  id: number;
  title: string;
  alias: string;
  type: string;
  riskLevel: string;
  icon: LucideIcon;
  description: string;
  isSecret?: boolean; // <--- This '?' makes it optional, fixing the error
}

// Default Missions (Typed as Mission[])
const BASE_MISSIONS: Mission[] = [
  {
    id: 1,
    title: "Chemical Engineer",
    alias: "Barista",
    type: "Full-Time",
    riskLevel: "Moderate",
    icon: Zap,
    description: "Expertise in extraction, steaming, and pouring art under pressure. Must handle rush hour without breaking a sweat.",
  },
  {
    id: 2,
    title: "Getaway Driver",
    alias: "Delivery Rider",
    type: "Contract",
    riskLevel: "High",
    icon: Target,
    description: "Knowledge of the city's shortcuts. Must have own bike and valid license. Timing is everything.",
  },
  {
    id: 3,
    title: "Crowd Control",
    alias: "Waiter / Host",
    type: "Shift-Based",
    riskLevel: "Low",
    icon: Shield,
    description: "Keeping the hostages (customers) happy and calm. Charisma and negotiation skills required.",
  },
];

// Secret Mission (Typed as Mission)
const SECRET_MISSION: Mission = {
  id: 99,
  title: " The Mastermind",
  alias: "Manager / Strategist",
  type: "Lifetime",
  riskLevel: "Critical",
  icon: Brain,
  description: "Orchestrating the entire operation. Must possess high IQ, leadership skills, and the ability to solve impossible problems.",
  isSecret: true,
};

// ... keep the rest of the component code exactly the same ...

export default function CareersPage() {
  const [clickCount, setClickCount] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  // EASTER EGG LOGIC
  const handleTitleClick = () => {
    if (showSecret) return;
    
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 3) {
      heistToast.info("Security Systems fluctuating...");
    }
    if (newCount === 5) {
      setShowSecret(true);
      heistToast.success("ACCESS GRANTED: Protocol 99 initiated.");
      // Reset click count so we don't trigger again
      setClickCount(0);
    }
  };

  const handleApply = (role: string) => {
    // Just a simulation
    heistToast.success(`Dossier submitted for: ${role}`,);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-12 pb-24 px-4 transition-colors duration-300">
      
      {/* HERO SECTION */}
      <div className="text-center mb-16 max-w-3xl mx-auto space-y-6 select-none">
        <div className="inline-block animate-pulse">
           <Siren className="w-8 h-8 text-heist-red mx-auto mb-2" />
        </div>
        
        {/* CLICK THIS TITLE 5 TIMES FOR EASTER EGG */}
        <h1 
          onClick={handleTitleClick}
          className="text-5xl md:text-7xl font-display uppercase cursor-pointer active:scale-95 transition-transform"
        >
          Join The <span className="text-heist-red">Crew</span>
        </h1>
        
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          We are not looking for employees. We are looking for accomplices. 
          <br/>
          <span className="text-xs font-mono opacity-50">(Tap the title to test security protocols)</span>
        </p>
      </div>

      {/* MISSIONS GRID */}
      <div className="max-w-5xl mx-auto grid gap-6">
        <AnimatePresence>
          {[...BASE_MISSIONS, ...(showSecret ? [SECRET_MISSION] : [])].map((job) => (
            <motion.div 
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.01 }}
              className={`group relative bg-card-bg border rounded-xl overflow-hidden transition-all duration-300
                ${job.isSecret 
                  ? 'border-heist-gold/50 shadow-2xl shadow-heist-gold/10' 
                  : 'border-border-color hover:border-heist-red'
                }
              `}
            >
              {/* Secret Background Effect */}
              {job.isSecret && (
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
              )}

              <div className="p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                
                {/* ICON & TITLE */}
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 rounded-lg flex items-center justify-center shrink-0 border
                    ${job.isSecret 
                      ? 'bg-heist-gold/10 border-heist-gold text-heist-gold' 
                      : 'bg-background border-border-color text-heist-red group-hover:bg-heist-red group-hover:text-white transition-colors'
                    }
                  `}>
                    <job.icon className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display uppercase flex items-center gap-3">
                      {job.title}
                      {job.isSecret && <Lock className="w-5 h-5 text-heist-gold animate-pulse" />}
                    </h3>
                    
                    <div className="flex flex-wrap gap-3 text-xs font-mono uppercase tracking-wider">
                      <span className="bg-background border border-border-color px-2 py-1 rounded">
                        Alias: {job.alias}
                      </span>
                      <span className="bg-background border border-border-color px-2 py-1 rounded">
                        Type: {job.type}
                      </span>
                      <span className={`px-2 py-1 rounded border ${
                        job.riskLevel === 'High' || job.riskLevel === 'Critical' 
                        ? 'border-red-500/50 text-red-500' 
                        : 'border-green-500/50 text-green-500'
                      }`}>
                        Risk: {job.riskLevel}
                      </span>
                    </div>

                    <p className="text-gray-500 max-w-xl text-sm leading-relaxed">
                      {job.description}
                    </p>
                  </div>
                </div>

                {/* ACTION BUTTON */}
                <Button 
                  onClick={() => handleApply(job.title)}
                  variant={job.isSecret ? "gold" : "outline"} 
                  className={`shrink-0 uppercase tracking-widest ${
                    !job.isSecret && "group-hover:bg-heist-red group-hover:text-white group-hover:border-heist-red"
                  }`}
                >
                  Accept Mission <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

              </div>
              
              {/* Hover Classified Stamp Effect */}
              <div className="absolute -right-8 -bottom-8 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none transform rotate-12">
                 <div className="border-4 border-heist-red text-heist-red font-display text-6xl uppercase p-4 tracking-tighter">
                   Classified
                 </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* FOOTER CTA */}
      <div className="text-center mt-16 p-8 bg-white/5 rounded-xl border border-dashed border-white/10 max-w-2xl mx-auto">
        <Briefcase className="w-8 h-8 mx-auto mb-4 text-gray-500" />
        <h4 className="font-bold text-lg mb-2">Don't see your specialization?</h4>
        <p className="text-gray-500 mb-4">
          Send your dossier to us anyway. We are always planning new jobs.
        </p>
        <a href="mailto:careers@coffeeheist.ke" className="text-heist-red hover:underline font-bold uppercase tracking-widest text-sm hover:text-foreground transition-colors">
          Send Encrypted CV to HQ
        </a>
      </div>

    </div>
  );
}
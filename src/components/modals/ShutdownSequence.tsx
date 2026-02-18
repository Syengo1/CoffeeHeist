'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Power, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ShutdownSequenceProps {
  isShuttingDown: boolean;
}

export function ShutdownSequence({ isShuttingDown }: ShutdownSequenceProps) {
  const [logIndex, setLogIndex] = useState(0);
  const logs = [
    "INITIATING DISCONNECT...",
    "WIPING SESSION DATA...",
    "ENCRYPTING LOCAL CACHE...",
    "CONNECTION SEVERED.",
    "GOODBYE, AGENT."
  ];

  // Typing effect for logs
  useEffect(() => {
    if (isShuttingDown && logIndex < logs.length) {
      const timer = setTimeout(() => {
        setLogIndex((prev) => prev + 1);
      }, 400); // Speed of logs
      return () => clearTimeout(timer);
    }
  }, [isShuttingDown, logIndex]);

  return (
    <AnimatePresence>
      {isShuttingDown && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none">
          
          {/* 1. BLACKOUT BACKGROUND */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="absolute inset-0 bg-black"
          />

          {/* 2. TERMINAL LOGS */}
          <div className="relative z-10 font-mono text-heist-red space-y-2 text-sm md:text-base">
            {logs.slice(0, logIndex).map((log, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2"
              >
                <span className="text-gray-500">{`>`}</span>
                <span className={i === logs.length - 1 ? "text-white animate-pulse" : "text-heist-red"}>
                  {log}
                </span>
              </motion.div>
            ))}
          </div>

          {/* 3. CRT POWER OFF EFFECT */}
          <motion.div
            initial={{ scaleY: 0, scaleX: 0, opacity: 0 }}
            animate={{ 
              scaleY: [0, 0.005, 1], // Open line vertically
              scaleX: [0, 1, 1], // Then horizontally
              opacity: [0, 1, 1] 
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-white mix-blend-overlay opacity-10"
          />
          
          {/* The Closing Animation (Reverse CRT) */}
          <motion.div
            initial={{ scaleY: 1, scaleX: 1, opacity: 0 }}
            animate={{ 
              scaleY: [1, 0.005, 0], // Collapse vertically
              scaleX: [1, 1, 0], // Then horizontally
              opacity: [0, 1, 1],
              backgroundColor: "#000"
            }}
            transition={{ delay: 2.2, duration: 0.4 }} // Wait for logs
            className="absolute inset-0 z-20 bg-black"
          />
        </div>
      )}
    </AnimatePresence>
  );
}
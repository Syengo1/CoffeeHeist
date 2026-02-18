'use client';

import { motion } from 'framer-motion';

// 1. GLITCH TEXT EFFECT (Fixed Types)
export const GlitchText = ({ text, size = "large" }: { text: string, size?: "small" | "large" }) => {
  return (
    <div className={`relative inline-block font-display uppercase tracking-tighter ${size === 'large' ? 'text-6xl md:text-8xl' : 'text-3xl md:text-4xl'}`}>
      <motion.span 
        className="relative z-10 block"
        initial={{ skewX: 0 }} // Changed from skew to skewX
        animate={{ skewX: [0, -5, 5, 0] }} // Changed from skew to skewX
        transition={{ repeat: Infinity, duration: 4, repeatDelay: 2 }}
      >
        {text}
      </motion.span>
      {/* Red Ghost Layer */}
      <motion.span 
        className="absolute top-0 left-0 -z-10 text-heist-red opacity-70"
        initial={{ x: 0, opacity: 0 }}
        animate={{ x: [-2, 2, -2], opacity: [0, 0.8, 0] }}
        transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
      >
        {text}
      </motion.span>
      {/* Cyan Ghost Layer */}
      <motion.span 
        className="absolute top-0 left-0 -z-10 text-cyan-500 opacity-70"
        initial={{ x: 0, opacity: 0 }}
        animate={{ x: [2, -2, 2], opacity: [0, 0.8, 0] }}
        transition={{ repeat: Infinity, duration: 2, repeatDelay: 3.1 }}
      >
        {text}
      </motion.span>
    </div>
  );
};

// ... keep OrigamiBird and DaliMaskBg the same
export const OrigamiBird = ({ className }: { className?: string }) => {
  return (
    <motion.svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
      initial={{ y: 0, rotate: 0 }}
      animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M12 2L2 22L12 18L22 22L12 2Z" /> 
    </motion.svg>
  );
};

export const DaliMaskBg = () => (
  <div className="absolute inset-0 pointer-events-none opacity-5 z-0 overflow-hidden">
     <svg className="absolute -right-20 top-20 w-96 h-96 text-heist-red" viewBox="0 0 100 100" fill="currentColor">
       <path d="M10,30 Q30,10 50,30 T90,30 Q90,60 50,90 Q10,60 10,30 Z" /> 
     </svg>
  </div>
);
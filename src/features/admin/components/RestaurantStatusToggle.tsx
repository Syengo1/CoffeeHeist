'use client';

import { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';

export function RestaurantStatusToggle() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex items-center gap-4 bg-heist-gray border border-white/5 p-4 rounded-xl">
      <div className={`p-3 rounded-full ${isOpen ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
        {isOpen ? <Unlock className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
      </div>
      
      <div className="flex-1">
        <h4 className="font-bold text-white uppercase text-sm">Restaurant Status</h4>
        <p className="text-xs text-gray-400">
          {isOpen ? "Systems Online. Accepting Orders." : "Vault Sealed. Orders Disabled."}
        </p>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-300
          ${isOpen ? 'bg-green-600' : 'bg-red-600'}
        `}
      >
        <span
          className={`
            inline-block h-6 w-6 transform rounded-full bg-white transition duration-300
            ${isOpen ? 'translate-x-9' : 'translate-x-1'}
          `}
        />
      </button>
    </div>
  );
}
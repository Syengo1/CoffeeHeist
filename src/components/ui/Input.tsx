import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({ className, label, error, icon, ...props }: InputProps) {
  return (
    <div className="w-full space-y-2">
      {label && <label className="text-xs font-bold uppercase tracking-widest text-gray-400">{label}</label>}
      <div className="relative group">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-heist-red transition-colors">
            {icon}
          </div>
        )}
        <input
          className={cn(
            "w-full bg-heist-gray/50 border border-white/10 rounded px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-heist-red focus:ring-1 focus:ring-heist-red transition-all",
            icon && "pl-10",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
}
'use client';

import { Toaster as Sonner } from 'sonner';

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          color: 'var(--foreground)',
          fontFamily: 'var(--font-sans)',
        },
        classNames: {
          title: 'text-heist-red font-display uppercase tracking-wider',
          description: 'text-foreground/60',
          actionButton: 'bg-heist-red text-white',
        },
      }}
    />
  );
}
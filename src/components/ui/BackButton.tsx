'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export function BackButton({ label = "Abort Mission" }: { label?: string }) {
  const router = useRouter();

  return (
    <button 
      onClick={() => router.back()}
      className="group flex items-center gap-2 text-gray-400 hover:text-heist-red transition-all duration-300 mb-6"
    >
      <div className="p-2 border border-white/10 rounded-full group-hover:border-heist-red group-hover:bg-heist-red/10 transition-colors">
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
      </div>
      <span className="font-display text-sm tracking-widest uppercase opacity-70 group-hover:opacity-100">
        {label}
      </span>
    </button>
  );
}
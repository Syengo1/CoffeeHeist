import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
}

export function StatCard({ title, value, trend, trendUp, icon: Icon }: StatCardProps) {
  return (
    <div className="bg-card-bg border border-border-color rounded-xl p-6 relative overflow-hidden group shadow-sm hover:border-heist-red/30 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-foreground/60 text-xs font-bold uppercase tracking-widest">{title}</p>
          <h3 className="text-3xl font-display text-foreground mt-1">{value}</h3>
        </div>
        <div className="p-3 bg-foreground/5 rounded-lg group-hover:bg-heist-red/10 transition-colors">
          <Icon className="w-6 h-6 text-heist-red" />
        </div>
      </div>
      
      {trend && (
        <div className={`text-xs font-bold flex items-center gap-1 ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
          <span>{trend}</span>
          <span className="text-foreground/40 font-normal">vs last shift</span>
        </div>
      )}
      
      {/* Background Decor */}
      <div className="absolute -bottom-4 -right-4 text-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity">
         <Icon className="w-24 h-24" />
      </div>
    </div>
  );
}
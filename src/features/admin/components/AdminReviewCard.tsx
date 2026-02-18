import { Star, Check, X, Trash2, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Review } from '@/features/reviews/data';

interface AdminReviewCardProps {
  review: Review;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function AdminReviewCard({ review, onApprove, onReject, onDelete }: AdminReviewCardProps) {
  return (
    <div className="bg-background border border-border-color p-5 rounded-lg flex flex-col gap-3 group hover:border-heist-red/30 transition-all shadow-sm">
      
      {/* HEADER: User & Date */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-full bg-foreground/5 flex items-center justify-center font-bold text-xs text-foreground/70">
              {review.user.charAt(0)}
           </div>
           <div>
             <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
               {review.user}
               {/* @ts-ignore - Handle optional isSecret if present */}
               {review.isSecret && <ShieldAlert className="w-3 h-3 text-heist-red" />}
             </h4>
             <span className="text-[10px] text-foreground/40 font-mono block">{review.date}</span>
           </div>
        </div>
        
        {/* Rating Stars */}
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-3 h-3 ${i < review.rating ? 'text-heist-gold fill-heist-gold' : 'text-foreground/20'}`} 
            />
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <p className="text-foreground/80 text-sm italic leading-relaxed bg-foreground/5 p-3 rounded border border-transparent">
        "{review.content}"
      </p>

      {/* ACTIONS */}
      <div className="pt-2 mt-auto flex gap-2">
        {review.status === 'pending' ? (
          <>
            <Button 
              onClick={() => onApprove?.(review.id)} 
              size="sm" 
              className="flex-1 bg-green-600 hover:bg-green-700 h-8 text-xs gap-1 text-white border-none"
            >
              <Check className="w-3 h-3" /> Broadcast
            </Button>
            <Button 
              onClick={() => onReject?.(review.id)} 
              size="sm" 
              className="flex-1 bg-red-600 hover:bg-red-700 h-8 text-xs gap-1 text-white border-none"
            >
              <X className="w-3 h-3" /> Burn
            </Button>
          </>
        ) : (
          <div className="flex justify-between items-center w-full pt-1 border-t border-border-color">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
               review.status === 'approved' 
                 ? 'text-green-600 bg-green-500/10 border border-green-500/20' 
                 : 'text-red-500 bg-red-500/10 border border-red-500/20'
            }`}>
              {review.status === 'approved' ? 'Broadcasted' : 'Rejected'}
            </span>
            <button 
              onClick={() => onDelete?.(review.id)}
              className="text-foreground/40 hover:text-red-500 transition-colors p-1"
              title="Delete Record"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
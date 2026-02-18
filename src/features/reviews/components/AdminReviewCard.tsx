import { Star, Check, X, Trash2 } from 'lucide-react';
import { Review } from '../data';
import { Button } from '@/components/ui/Button';

interface AdminReviewCardProps {
  review: Review;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function AdminReviewCard({ review, onApprove, onReject, onDelete }: AdminReviewCardProps) {
  return (
    <div className="bg-heist-gray border border-white/5 p-4 rounded-lg flex flex-col gap-3 group hover:border-white/20 transition-all">
      
      {/* HEADER: User & Date */}
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-bold text-white text-sm">{review.user}</h4>
          <span className="text-xs text-gray-500">{review.date}</span>
        </div>
        
        {/* Rating Stars */}
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-3 h-3 ${i < review.rating ? 'text-heist-gold fill-heist-gold' : 'text-gray-600'}`} 
            />
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <p className="text-gray-300 text-sm italic">"{review.content}"</p>

      {/* ACTIONS */}
      <div className="pt-3 mt-auto border-t border-white/5 flex gap-2">
        {review.status === 'pending' ? (
          <>
            <Button 
              onClick={() => onApprove?.(review.id)} 
              size="sm" 
              className="flex-1 bg-green-600 hover:bg-green-700 h-8 text-xs gap-1"
            >
              <Check className="w-3 h-3" /> Broadcast
            </Button>
            <Button 
              onClick={() => onReject?.(review.id)} 
              size="sm" 
              className="flex-1 bg-red-600 hover:bg-red-700 h-8 text-xs gap-1"
            >
              <X className="w-3 h-3" /> Burn
            </Button>
          </>
        ) : (
          <div className="flex justify-between items-center w-full">
            <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
               review.status === 'approved' ? 'text-green-500 bg-green-500/10' : 'text-red-500 bg-red-500/10'
            }`}>
              {review.status === 'approved' ? 'Broadcasted' : 'Rejected'}
            </span>
            <button 
              onClick={() => onDelete?.(review.id)}
              className="text-gray-500 hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
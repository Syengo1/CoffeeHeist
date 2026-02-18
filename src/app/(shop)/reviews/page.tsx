'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, Send, ShieldAlert, Lock, Unlock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';
import { MOCK_REVIEWS, Review } from '@/features/reviews/data';

// 1. Define the extended type locally
interface ExtendedReview extends Review {
  isSecret?: boolean;
}

// Custom Easter Egg Component: Redacted Text
const RedactedText = ({ text }: { text: string }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  return (
    <span 
      onMouseEnter={() => setIsRevealed(true)}
      onMouseLeave={() => setIsRevealed(false)}
      className={`cursor-help transition-all duration-300 px-1 rounded ${
        isRevealed ? 'bg-transparent text-heist-red font-bold' : 'bg-foreground text-transparent select-none'
      }`}
    >
      {text}
    </span>
  );
};

export default function ReviewsPage() {
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', content: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Simulate "Decryption" process on load
  useEffect(() => {
    const timer = setTimeout(() => setIsDecrypted(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Filter approved reviews + Add a hardcoded "Secret" review
  const publicReviews: ExtendedReview[]= [
    ...MOCK_REVIEWS.filter(r => r.status === 'approved'),
    {
      id: 'secret-berlin',
      user: 'Berlin',
      rating: 5,
      content: 'The plan was perfect. The coffee was hot. <redacted>The hostages were cooperative.</redacted> A true masterpiece.',
      status: 'approved',
      date: '2025-12-09',
      isSecret: true,
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setNewReview({ name: '', content: '', rating: 5 });
      heistToast.success("Encrypted packet sent to HQ.");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-12 pb-24 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-heist-red/10 text-heist-red text-xs font-bold uppercase tracking-widest border border-heist-red/20 animate-pulse">
            <ShieldAlert className="w-3 h-3" /> Secure Frequency
          </div>
          <h1 className="text-5xl md:text-6xl font-display uppercase tracking-tighter">
            Public <span className="text-heist-red">Intel</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Intercepted transmissions from the field. Verify the quality of our operation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* 1. BROADCAST FORM (Left / Top) */}
          <div className="lg:col-span-4 h-fit sticky top-24 z-10">
            <div className="bg-card-bg border border-border-color p-8 rounded-xl shadow-2xl relative overflow-hidden group">
              {/* Decorative Background Noise */}
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
              
              <h3 className="text-xl font-display uppercase mb-6 flex items-center gap-2 relative z-10">
                <Send className="w-5 h-5 text-heist-red" /> Broadcast Signal
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <Input 
                  label="Agent Codename" 
                  value={newReview.name}
                  onChange={e => setNewReview({...newReview, name: e.target.value})}
                  required 
                  placeholder="e.g. Rio"
                />
                
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Operation Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: star})}
                        className={`transition-transform hover:scale-110 focus:outline-none ${star <= newReview.rating ? 'text-heist-gold' : 'text-gray-300 dark:text-gray-700'}`}
                      >
                        <Star className="w-8 h-8 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Encrypted Message</label>
                  <textarea 
                    className="w-full bg-background border border-border-color rounded px-4 py-3 focus:border-heist-red focus:outline-none min-h-[120px] text-foreground placeholder:text-gray-500 transition-colors"
                    placeholder="Report on the quality of the loot..."
                    value={newReview.content}
                    onChange={e => setNewReview({...newReview, content: e.target.value})}
                    required
                  />
                </div>

                <Button type="submit" className="w-full" isLoading={isSubmitting}>
                  Encrypt & Transmit
                </Button>
              </form>
            </div>
          </div>

          {/* 2. INTEL FEED (Right / Bottom) */}
          <div className="lg:col-span-8 space-y-6">
            {!isDecrypted ? (
               // Loading State: Decryption Animation
               <div className="flex flex-col items-center justify-center h-64 space-y-4">
                 <Lock className="w-12 h-12 text-heist-red animate-bounce" />
                 <p className="font-mono text-heist-red text-sm animate-pulse">DECRYPTING SECURE LOGS...</p>
               </div>
            ) : (
              // Decrypted Feed
              publicReviews.map((review, index) => (
                <motion.div 
                  key={review.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative p-6 rounded-xl border transition-all duration-300 group
                    ${review.isSecret 
                      ? 'bg-heist-red/5 border-heist-red/30 hover:border-heist-red' 
                      : 'bg-card-bg border-border-color hover:border-heist-red/30'
                    }
                  `}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-xl
                        ${review.isSecret ? 'bg-heist-red text-white' : 'bg-foreground/5 text-foreground'}
                      `}>
                        {review.user.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm uppercase flex items-center gap-2">
                          {review.user}
                          {review.isSecret && <Lock className="w-3 h-3 text-heist-red" />}
                        </h4>
                        <div className="flex text-heist-gold text-xs mt-1">
                          {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-gray-500 bg-background px-2 py-1 rounded border border-border-color">
                      {review.date}
                    </span>
                  </div>

                  <div className="text-gray-600 dark:text-gray-300 italic leading-relaxed relative z-10">
                    <MessageSquare className="absolute -top-2 -left-2 w-8 h-8 text-foreground/5 -z-10" />
                    "
                    {review.isSecret ? (
                      // Parse the secret review for the <redacted> tag
                      <>
                        The plan was perfect. The coffee was hot. <RedactedText text="The hostages were cooperative" />. A true masterpiece.
                      </>
                    ) : (
                      review.content
                    )}
                    "
                  </div>
                </motion.div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
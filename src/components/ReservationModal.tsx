'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Users, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API
    setTimeout(() => {
      setIsLoading(false);
      setStep(2); // Show success state
      heistToast.success("The Professor has secured your table.");
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 m-auto z-[101] w-full max-w-lg h-fit p-4"
          >
            <div className="bg-heist-dark border border-heist-red/30 rounded-xl overflow-hidden shadow-2xl shadow-red-900/20 relative">
              
              {/* Origami Decor */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-heist-red/10 rounded-bl-full -mr-10 -mt-10" />

              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-white z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-8">
                {step === 1 ? (
                  <>
                    <h2 className="text-3xl font-display uppercase mb-2">Secure <span className="text-heist-red">Location</span></h2>
                    <p className="text-gray-400 text-sm mb-6">Book a table. Do not reveal the location to anyone else.</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Input icon={<Calendar className="w-4 h-4"/>} type="date" required className="bg-heist-gray" />
                        <Input icon={<Clock className="w-4 h-4"/>} type="time" required className="bg-heist-gray" />
                      </div>
                      <Input icon={<Users className="w-4 h-4"/>} type="number" placeholder="Number of Operatives" min={1} max={10} required />
                      <Input placeholder="Codename (Name)" required />
                      
                      <Button variant="primary" className="w-full mt-4" isLoading={isLoading}>
                        Confirm Reservation
                      </Button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-8 animate-fade-in">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-display uppercase text-white">Table Secured</h3>
                    <p className="text-gray-400 mt-2 mb-6">We await your arrival. The clock is ticking.</p>
                    <Button variant="outline" onClick={onClose} className="w-full">
                      Close Channel
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
'use client';

import { useState } from 'react';
import { Calendar, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';

export default function ReservationsPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      heistToast.success("Table Secured. Don't be late.");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background pt-8 px-4 pb-24">
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
        <h1 className="text-5xl font-display uppercase">Secure a <span className="text-heist-red">Location</span></h1>
        <p className="text-gray-500">
          Planning a meeting? Reserve a secure zone for you and your team.
        </p>
      </div>

      <div className="max-w-xl mx-auto bg-card-bg border border-border-color p-8 rounded-xl shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input type="date" className="w-full pl-10 bg-background border border-border-color rounded p-3" required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Time</label>
              <div className="relative">
                <Clock className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input type="time" className="w-full pl-10 bg-background border border-border-color rounded p-3" required />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Party Size (Operatives)</label>
            <div className="relative">
              <Users className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
              <select className="w-full pl-10 bg-background border border-border-color rounded p-3 text-foreground">
                <option>2 Operatives</option>
                <option>4 Operatives</option>
                <option>6+ (Requires Admin Approval)</option>
              </select>
            </div>
          </div>

          <Input label="Main Contact" placeholder="The Professor" />

          <Button type="submit" className="w-full" size="lg" isLoading={loading}>
            Confirm Reservation
          </Button>
        </form>
      </div>
    </div>
  );
}
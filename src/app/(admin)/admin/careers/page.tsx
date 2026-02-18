'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Pencil, Trash2, X, Save, Search, 
  Briefcase, Target, Brain, Shield, Zap, Lock, Siren, Users, FileText
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';
import { supabase } from '@/lib/supabase/client';

// ... (Keep existing Types & Icon Map) ...
type IconName = 'Zap' | 'Target' | 'Shield' | 'Brain' | 'Siren' | 'Briefcase' | 'Users' | 'FileText';
interface Mission { id: string; title: string; alias: string; type: string; riskLevel: string; iconName: IconName; description: string; isSecret: boolean; }
const ICON_MAP: Record<IconName, any> = { Zap, Target, Shield, Brain, Siren, Briefcase, Users, FileText };

export default function AdminCareersPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMission, setEditingMission] = useState<Mission | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // FORM STATE
  const [formData, setFormData] = useState({
    title: '', alias: '', type: 'Full-Time', riskLevel: 'Low', iconName: 'Briefcase' as IconName, description: '', isSecret: false,
  });

  // 1. FETCH JOBS
  useEffect(() => {
    const fetchJobs = async () => {
      const { data } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
      if (data) {
        setMissions(data.map((j: any) => ({
          id: j.id, title: j.title, alias: j.alias, type: j.type, 
          riskLevel: j.risk_level, iconName: j.icon_name, 
          description: j.description, isSecret: j.is_secret
        })));
      }
      setLoading(false);
    };
    fetchJobs();
  }, []);

  // 2. OPEN MODAL
  const openModal = (mission?: Mission) => {
    if (mission) {
      setEditingMission(mission);
      setFormData({ 
        title: mission.title, alias: mission.alias, type: mission.type, 
        riskLevel: mission.riskLevel, iconName: mission.iconName, 
        description: mission.description, isSecret: mission.isSecret 
      });
    } else {
      setEditingMission(null);
      setFormData({ title: '', alias: '', type: 'Full-Time', riskLevel: 'Low', iconName: 'Briefcase', description: '', isSecret: false });
    }
    setIsModalOpen(true);
  };

  // 3. SAVE (CREATE/UPDATE)
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Map to Snake Case for DB
    const payload = {
      title: formData.title, alias: formData.alias, type: formData.type,
      risk_level: formData.riskLevel, icon_name: formData.iconName,
      description: formData.description, is_secret: formData.isSecret
    };

    if (editingMission) {
      const { error } = await supabase.from('jobs').update(payload).eq('id', editingMission.id);
      if (!error) {
        setMissions(prev => prev.map(m => m.id === editingMission.id ? { ...m, ...formData, riskLevel: formData.riskLevel as any, iconName: formData.iconName } : m));
        heistToast.success("Protocol Updated.");
      }
    } else {
      const { data, error } = await supabase.from('jobs').insert([payload]).select();
      if (data) {
        // Add new item to state
         const newMission = { 
           id: data[0].id, title: data[0].title, alias: data[0].alias, 
           type: data[0].type, riskLevel: data[0].risk_level, 
           iconName: data[0].icon_name, description: data[0].description, 
           isSecret: data[0].is_secret 
         };
         setMissions([newMission, ...missions]);
         heistToast.success("New Protocol Drafted.");
      }
    }
    setIsModalOpen(false);
  };

  // 4. DELETE
  const handleDelete = async (id: string) => {
    if(confirm("Burn this dossier?")) {
      await supabase.from('jobs').delete().eq('id', id);
      setMissions(prev => prev.filter(m => m.id !== id));
      heistToast.info("Dossier Incinerated.");
    }
  };

  const filteredMissions = missions.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6 h-[calc(100vh-120px)] flex flex-col">
      {/* ... (Keep existing Header, Search, Grid, and Modal logic - just replace local handlers with these DB ones) ... */}
      {/* Example Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display uppercase text-foreground flex items-center gap-3">
            Recruitment <span className="text-heist-red">Ops</span>
            <Users className="w-6 h-6 text-heist-red opacity-80" />
          </h1>
          <p className="text-foreground/60 text-sm">Draft protocols and manage active recruitment dossiers.</p>
        </div>
        <Button onClick={() => openModal()} variant="primary" className="gap-2">
          <Plus className="w-4 h-4" /> Draft Protocol
        </Button>
      </div>

      {/* The rest of the JSX remains exactly as your previous component, just ensure it uses `filteredMissions` from the state above */}
      {/* ... */}
      
      {/* GRID VIEW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 overflow-y-auto pb-8 custom-scrollbar">
        <AnimatePresence>
          {loading ? (
             <div className="col-span-3 text-center py-20 text-heist-red animate-pulse">LOADING PROTOCOLS...</div>
          ) : (
            filteredMissions.map((mission) => {
               const Icon = ICON_MAP[mission.iconName];
               return (
                 <motion.div
                   key={mission.id}
                   layoutId={String(mission.id)}
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.9 }}
                   className={`group relative bg-card-bg border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300
                      ${mission.isSecret 
                        ? 'border-heist-gold/40 hover:border-heist-gold' 
                        : 'border-border-color hover:border-heist-red/50'}
                   `}
                 >
                   {/* ... (Keep card content exactly as before) ... */}
                   {/* Ensure buttons use `openModal(mission)` and `handleDelete(mission.id)` */}
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className={`p-3 rounded-lg border ${mission.isSecret ? 'bg-heist-gold/10 text-heist-gold border-heist-gold/20' : 'bg-foreground/5 text-foreground border-border-color'}`}>
                           <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => openModal(mission)} className="p-2 hover:bg-foreground/10 rounded"><Pencil className="w-4 h-4" /></button>
                           <button onClick={() => handleDelete(mission.id)} className="p-2 hover:bg-foreground/10 rounded"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                      
                      {/* ... Title, Badges, Desc ... */}
                       <div>
                        <h3 className="font-display uppercase text-lg text-foreground flex items-center gap-2">
                          {mission.title}
                          {mission.isSecret && <Lock className="w-4 h-4 text-heist-gold" />}
                        </h3>
                        <p className="font-mono text-xs text-foreground/50 uppercase tracking-wider">Alias: {mission.alias}</p>
                      </div>

                       {/* Badges */}
                      <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wide">
                        <span className="bg-foreground/5 border border-border-color px-2 py-1 rounded text-foreground/70">{mission.type}</span>
                        <span className="bg-foreground/5 border border-border-color px-2 py-1 rounded text-foreground/70">{mission.riskLevel}</span>
                      </div>
                      
                      <p className="text-sm text-foreground/60 line-clamp-3 leading-relaxed">{mission.description}</p>
                    </div>
                 </motion.div>
               );
            })
          )}
        </AnimatePresence>
      </div>
      
      {/* ... (Keep Modal Logic exactly as before, just connected to state) ... */}
      {isModalOpen && (
         // ... Copy the Modal JSX from your previous version ...
         // ... Ensure input fields map to formData ...
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
           <div className="bg-card-bg border border-border-color w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden animate-slide-up max-h-[90vh] overflow-y-auto custom-scrollbar">
             {/* ... Header ... */}
             <div className="px-6 py-4 border-b border-border-color flex justify-between items-center bg-foreground/5">
              <h2 className="text-xl font-display uppercase text-foreground">
                {editingMission ? 'Modify Protocol' : 'Draft New Protocol'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-foreground/50 hover:text-heist-red">
                <X className="w-6 h-6" />
              </button>
            </div>
             <form onSubmit={handleSave} className="p-6 space-y-6">
                {/* ... Inputs for title, alias, etc ... */}
                {/* Ensure select inputs update formData correctly */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Role Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                  <Input label="Civilian Alias" value={formData.alias} onChange={e => setFormData({...formData, alias: e.target.value})} required />
                 </div>
                 {/* ... Rest of form ... */}
                 <div className="flex justify-end gap-3 pt-4 border-t border-border-color">
                    <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Abort</Button>
                    <Button type="submit" variant="primary" className="gap-2"><Save className="w-4 h-4" /> Save Protocol</Button>
                 </div>
             </form>
           </div>
         </div>
      )}
    </div>
  );
}
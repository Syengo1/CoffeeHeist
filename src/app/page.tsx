'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Search, ChevronRight, Star, Quote, Clock, MapPin, Loader2, Tag, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GlitchText, OrigamiBird, DaliMaskBg } from '@/components/ui/HeistVisuals';
import { ReservationModal, ReviewModal } from '@/components/modals/HomeModals';
import { supabase } from '@/lib/supabase/client'; 
import { Category } from '@/features/menu/data'; 

// --- TYPES ---
interface HomeMenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  category: Category;
  image: string;
  isBogo?: boolean;
}

interface HomeReview {
  id: string;
  user: string;
  rating: number;
  content: string;
  date: string;
}

// --- SLIDER DATA (Static Assets) ---
const HERO_SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2574",
    badge: "The Resistance is Brewing",
    title: "Coffee Heist",
    desc: "Kilimani's headquarters for premium blends and gourmet plans."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000",
    badge: "Target Acquired",
    title: "The Big Loot",
    desc: "Gourmet burgers and meals worth getting caught for."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000",
    badge: "Secure The Bag",
    title: "Sweet Escape",
    desc: "Desserts and ambiance to plot your next move."
  }
];

export default function Home() {
  // UI State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isResOpen, setIsResOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  
  // Data State
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [menuItems, setMenuItems] = useState<HomeMenuItem[]>([]);
  const [reviews, setReviews] = useState<HomeReview[]>([]);
  const [loading, setLoading] = useState(true);

  // Parallax Effect
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  // 1. DATA FETCHING (The Link to the Vault)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // A. Fetch Menu (Active Items Only)
        const menuReq = supabase
          .from('menu_items')
          .select('*')
          .eq('is_available', true)
          .order('name');
        
        // B. Fetch Reviews (Approved Only, Limit 3)
        const reviewsReq = supabase
          .from('reviews')
          .select('*')
          .eq('status', 'approved')
          .order('created_at', { ascending: false })
          .limit(3);

        const [menuRes, reviewsRes] = await Promise.all([menuReq, reviewsReq]);

        if (menuRes.data) {
          setMenuItems(menuRes.data.map((item: any) => ({
            id: item.id,
            name: item.name,
            description: item.description,
            price: item.price,
            salePrice: item.sale_price, // Map DB snake_case to camelCase
            category: item.category,
            image: item.image,
            isBogo: item.is_bogo,
          })));
        }

        if (reviewsRes.data) {
          setReviews(reviewsRes.data.map((r: any) => ({
            id: r.id,
            user: r.user_name,
            rating: r.rating,
            content: r.content,
            date: new Date(r.created_at).toLocaleDateString(),
          })));
        }
      } catch (error) {
        console.error("Data sync failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Auto-Slide Logic
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Filter Logic
  const filteredMenu = menuItems.filter(item => 
    (activeCategory === 'All' || item.category === activeCategory) &&
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-heist-red selection:text-white transition-colors duration-300">
      
      {/* MODALS */}
      <ReservationModal isOpen={isResOpen} onClose={() => setIsResOpen(false)} />
      <ReviewModal isOpen={isReviewOpen} onClose={() => setIsReviewOpen(false)} />

      {/* 1. HERO SLIDER */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-black/50 z-10" />
            <Image 
              src={HERO_SLIDES[currentSlide].image} 
              alt="Hero Slide"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto space-y-8">
          <OrigamiBird className="w-12 h-12 text-heist-red absolute -top-20 left-10 opacity-80 animate-bounce" />
          <OrigamiBird className="w-8 h-8 text-white absolute bottom-20 right-10 opacity-50" />

          <div key={currentSlide} className="space-y-6">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-heist-red/90 px-4 py-1 text-sm font-bold tracking-[0.2em] uppercase transform -rotate-2 backdrop-blur-sm text-white shadow-lg"
            >
              {HERO_SLIDES[currentSlide].badge}
            </motion.div>
            
            <div className="py-2">
              <GlitchText text={HERO_SLIDES[currentSlide].title} size="large" />
            </div>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-200 font-light max-w-2xl mx-auto drop-shadow-lg"
            >
              {HERO_SLIDES[currentSlide].desc}
            </motion.p>
          </div>

          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.6 }}
             className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Button size="lg" variant="primary" onClick={() => document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth'})}>
              View The Loot (Menu)
            </Button>
            <Button size="lg" variant="outline" className="bg-black/30 backdrop-blur-md border-white/30 text-white hover:bg-white hover:text-black" onClick={() => setIsResOpen(true)}>
              Secure A Table
            </Button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-3">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'w-12 bg-heist-red' : 'w-4 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. THE BLUEPRINT */}
      <section className="py-24 px-6 relative border-b border-border-color">
        <DaliMaskBg />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] rounded-2xl overflow-hidden group border border-border-color shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2000" 
              alt="The Brewing Process"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
               <p className="font-mono text-heist-gold text-xs">COORDINATES: -1.2921, 36.8219</p>
            </div>
          </div>

          <div className="space-y-6 relative z-10">
            <h2 className="text-4xl font-display uppercase">The <span className="text-heist-red">Plan</span></h2>
            <p className="text-foreground/70 text-lg leading-relaxed">
              We don't just serve coffee; we execute precision brewing. Every cup is a calculated risk, every meal a planned operation. Located in the heart of Kilimani, our safehouse is designed for those who appreciate the finer details.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start gap-3">
                <Clock className="text-heist-red w-6 h-6" />
                <div>
                  <h4 className="font-bold uppercase text-sm">Operation Hours</h4>
                  <p className="text-xs text-foreground/60">07:00 - 22:00 Daily</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-heist-red w-6 h-6" />
                <div>
                  <h4 className="font-bold uppercase text-sm">Safehouse</h4>
                  <p className="text-xs text-foreground/60">Adlife Plaza, Kilimani</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MENU CAROUSEL */}
      <section id="menu-section" className="py-24 px-4 bg-card-bg relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-display uppercase mb-2">The <span className="text-heist-red">Arsenal</span></h2>
              <p className="text-foreground/60">Choose your weapon. Stocks are limited.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
               <div className="relative w-full sm:w-64">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50 w-4 h-4" />
                 <input 
                   type="text" 
                   placeholder="Search inventory..." 
                   className="pl-10 pr-4 py-2 rounded bg-background border border-border-color focus:border-heist-red focus:outline-none w-full text-foreground"
                   onChange={(e) => setSearchTerm(e.target.value)}
                 />
               </div>
               <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                 {['All', 'Coffee', 'Food', 'Dessert'].map(cat => (
                   <button 
                     key={cat}
                     onClick={() => setActiveCategory(cat as Category)}
                     className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider border transition-all whitespace-nowrap ${
                       activeCategory === cat 
                        ? 'bg-heist-red border-heist-red text-white' 
                        : 'border-border-color text-foreground/60 hover:text-foreground'
                     }`}
                   >
                     {cat}
                   </button>
                 ))}
               </div>
            </div>
          </div>

          {loading ? (
             <div className="h-64 flex items-center justify-center text-heist-red font-mono animate-pulse gap-2">
                <Loader2 className="w-6 h-6 animate-spin" /> INITIALIZING VAULT PROTOCOLS...
             </div>
          ) : (
            <div className="flex overflow-x-auto gap-6 pb-8 snap-x custom-scrollbar">
              {filteredMenu.map(item => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="min-w-[280px] md:min-w-[320px] snap-center bg-background border border-border-color rounded-xl overflow-hidden hover:border-heist-red/50 transition-all group flex flex-col"
                >
                  <div className="h-48 relative overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    
                    {/* DYNAMIC BADGES */}
                    {item.isBogo && (
                      <span className="absolute top-2 right-2 bg-heist-gold text-black text-[10px] font-bold px-2 py-1 uppercase rounded flex items-center gap-1 shadow-lg z-10">
                        <Tag className="w-3 h-3" /> 2-For-1
                      </span>
                    )}

                    {item.salePrice && (
                       <span className="absolute top-2 left-2 bg-heist-red text-white text-[10px] font-bold px-2 py-1 uppercase rounded flex items-center gap-1 shadow-lg animate-pulse z-10">
                         <AlertTriangle className="w-3 h-3" /> Sale
                       </span>
                    )}
                  </div>
                  
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-display uppercase text-lg text-foreground line-clamp-1">{item.name}</h3>
                    </div>
                    
                    <p className="text-sm text-foreground/60 line-clamp-2 mb-4 flex-1">{item.description}</p>
                    
                    <div className="flex items-center justify-between mt-auto">
                        <div className="flex flex-col">
                            {item.salePrice ? (
                                <>
                                  <span className="text-xs text-foreground/40 line-through font-mono">KES {item.price}</span>
                                  <span className="font-bold text-heist-red font-mono">KES {item.salePrice}</span>
                                </>
                            ) : (
                                <span className="font-bold text-heist-gold font-mono">KES {item.price}</span>
                            )}
                        </div>
                        <Link href="/menu">
                            <Button size="sm" variant="outline" className="group-hover:bg-heist-red group-hover:text-white group-hover:border-heist-red transition-all">
                            Inspect
                            </Button>
                        </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <div className="min-w-[200px] flex items-center justify-center snap-center">
                <Link href="/menu" className="group flex flex-col items-center gap-4 text-foreground/50 hover:text-heist-red transition-colors">
                  <div className="w-16 h-16 rounded-full border border-current flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ChevronRight className="w-8 h-8" />
                  </div>
                  <span className="font-display uppercase tracking-widest text-sm">View Full Menu</span>
                </Link>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 4. REVIEWS SLIDER */}
      <section className="py-24 px-4 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-heist-red/5 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
             <h2 className="text-4xl font-display uppercase">Public <span className="text-heist-red">Intel</span></h2>
             <Button variant="ghost" onClick={() => setIsReviewOpen(true)} className="gap-2 text-heist-gold hover:text-foreground">
               <Star className="w-4 h-4" /> Transmit Review
             </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div 
                key={review.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card-bg border border-border-color p-8 rounded-xl relative hover:-translate-y-2 transition-transform duration-300 shadow-sm"
              >
                <Quote className="absolute top-4 right-4 text-heist-red/20 w-12 h-12" />
                <div className="flex text-heist-gold mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-foreground/70 italic mb-6 relative z-10 leading-relaxed">"{review.content}"</p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center font-display font-bold text-foreground">
                     {review.user.charAt(0)}
                   </div>
                   <div>
                     <h4 className="font-bold text-sm uppercase text-foreground">{review.user}</h4>
                     <span className="text-xs text-foreground/50">{review.date}</span>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Twitter, Twitch, ArrowRight, ChevronRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../constants';
import { GlitchText } from './ui/GlitchText';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-los-black/90 backdrop-blur-xl py-3 border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-12 items-center gap-4">
          
          {/* Logo Area (Left) */}
          <div className="col-span-1 lg:col-span-2 flex justify-start">
             <a href="#" className="flex items-center gap-3 group relative z-50">
               <div className="relative h-8 md:h-10 w-auto flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <img 
                    src="https://cdn.escharts.com/uploads/public/67e/6db/266/67e6db266344e047162553.png" 
                    alt="LOS GRANDES" 
                    className="w-auto h-full object-contain filter brightness-100 group-hover:brightness-125 transition-all"
                  />
               </div>
             </a>
          </div>

          {/* Desktop Links (Center) */}
          <div className="hidden lg:flex col-span-8 items-center justify-center">
            <div className="flex items-center gap-8 xl:gap-10">
               {NAV_LINKS.map((link) => (
                 <a 
                   key={link.label} 
                   href={link.href}
                   className="relative font-sans text-xs font-bold uppercase tracking-[0.15em] text-gray-400 hover:text-white transition-colors group py-2"
                 >
                   {link.label}
                   <span className="absolute bottom-0 left-0 w-full h-[2px] bg-los-orange transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right group-hover:origin-left"></span>
                   <span className="absolute -top-1 -right-2 w-1 h-1 bg-los-orange rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></span>
                 </a>
               ))}
            </div>
          </div>
          
          {/* Desktop CTA (Right) */}
          <div className="hidden lg:flex col-span-2 items-center justify-end gap-6">
             {/* Shop Icon Mini */}
             <a href="#" className="text-gray-400 hover:text-los-orange transition-colors">
                <ShoppingBag size={20} />
             </a>

             {/* Primary CTA Button */}
             <button className="relative px-6 py-2 overflow-hidden group bg-transparent border border-white/10 hover:border-los-orange/50 transition-colors skew-x-[-10deg]">
                <div className="absolute inset-0 w-full h-full bg-white/5 group-hover:bg-los-orange transition-colors duration-300"></div>
                <span className="relative skew-x-[10deg] font-display text-sm tracking-widest uppercase text-white group-hover:text-black transition-colors duration-300 flex items-center gap-2">
                  PARCEIRO <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-2 group-hover:ml-0" />
                </span>
             </button>
          </div>

          {/* Mobile Toggle (Right) */}
          <div className="col-span-1 lg:hidden flex justify-end">
             <button 
               className="text-white hover:text-los-orange transition-colors relative z-50 p-2"
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             >
               {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
             </button>
          </div>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
            exit={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-los-black z-40 flex flex-col pt-24 pb-8 px-6 overflow-hidden"
          >
            {/* Background Decor */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
               <div className="absolute -right-20 top-1/4 text-[40vh] font-display font-black text-white/5 leading-none select-none blur-sm">
                 LOS
               </div>
               <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,61,0,0.1),transparent_70%)]"></div>
               <div className="absolute bottom-0 left-0 w-full h-full bg-noise opacity-5 mix-blend-overlay"></div>
            </div>

            {/* Menu Links */}
            <div className="flex-1 flex flex-col justify-center space-y-4 relative z-10">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (idx * 0.05), duration: 0.5 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex items-end gap-4 border-b border-white/5 pb-2 hover:border-los-orange/50 transition-colors"
                >
                  <span className="text-los-orange/50 font-mono text-xs mb-2 group-hover:text-los-orange transition-colors">
                    0{idx + 1}
                  </span>
                  <GlitchText 
                    text={link.label} 
                    className="font-display text-5xl md:text-6xl text-white group-hover:text-transparent group-hover:stroke-white transition-all uppercase"
                  />
                  <ArrowRight className="text-los-orange opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 mb-3 ml-auto" />
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               className="relative z-10 mt-8 space-y-6"
            >
              <button className="w-full py-4 bg-white text-los-black font-display text-xl uppercase tracking-wider hover:bg-los-orange hover:text-white transition-all duration-300 clip-diagonal shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                Seja Parceiro
              </button>

              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                 <span className="text-gray-500 font-mono text-[10px] tracking-widest uppercase">
                    © 2025 LOS GRANDES
                 </span>
                 <div className="flex gap-6 text-gray-400">
                    <a href="#" className="hover:text-los-orange hover:scale-110 transition-all"><Instagram size={20} /></a>
                    <a href="#" className="hover:text-los-orange hover:scale-110 transition-all"><Twitter size={20} /></a>
                    <a href="#" className="hover:text-los-orange hover:scale-110 transition-all"><Twitch size={20} /></a>
                 </div>
              </div>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Twitch, Instagram, Twitter } from 'lucide-react';
import { HERO_SLIDES } from '../constants';
import { GlitchText } from './ui/GlitchText';

const SLIDE_DURATION = 6000;

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  const currentData = HERO_SLIDES[currentSlide];

  // Visual variants
  const slideVariants = {
    initial: { scale: 1.1, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1, 
      transition: { scale: { duration: 6, ease: "linear" }, opacity: { duration: 0.8 } }
    },
    exit: { opacity: 0, transition: { duration: 0.8 } }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-los-black clip-torn-bottom">
      
      {/* Background Slider */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={currentData.id}
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-los-black" />
          <img 
            src={currentData.image} 
            alt={currentData.alt}
            className="w-full h-full object-cover opacity-80"
            style={{ objectPosition: currentData.objectPosition || 'center' }}
            loading="eager"
          />
          {/* Grain Overlay */}
          <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-overlay pointer-events-none" />
          
          {/* Gradient Vignette (Brand Guide style: heavy contrast) */}
          <div className="absolute inset-0 bg-gradient-to-r from-los-black/95 via-los-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-los-black via-transparent to-transparent opacity-90" />
        </motion.div>
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
        <div className="max-w-6xl space-y-4">
          
          {/* Category Tag */}
          <div className="overflow-hidden mb-2 pl-1">
            <motion.div
              key={`cat-${currentData.id}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center gap-3"
            >
              <span className="w-8 h-[3px] bg-los-orange box-shadow-neon" />
              <span className="text-los-orange font-sans font-bold tracking-[0.2em] text-sm md:text-base uppercase">
                {currentData.category}
              </span>
            </motion.div>
          </div>

          {/* Main Headline - Massive Scale & Refined Typography */}
          <div className="overflow-hidden relative z-20 -ml-1 md:-ml-2 py-2">
             <motion.div
               key={`head-${currentData.id}`}
               initial={{ y: "100%" }}
               animate={{ y: 0 }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
             >
                <GlitchText 
                  as="h1" 
                  text="LOS GRANDES" 
                  className="font-display font-black text-[14vw] md:text-[11rem] lg:text-[13rem] leading-[0.8] text-white tracking-tighter uppercase drop-shadow-2xl"
                />
             </motion.div>
          </div>

          {/* Subheadline - Work Sans */}
          <motion.h2 
            key={`sub-${currentData.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-sans text-lg md:text-2xl text-gray-300 font-light max-w-2xl leading-relaxed pl-1"
          >
            A organização que transformou o cenário. <strong className="text-white font-bold">Uma só paixão, milhões de corações.</strong>
          </motion.h2>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-10 pl-1"
          >
             <button className="group relative px-10 py-5 bg-los-orange text-white overflow-hidden clip-diagonal shadow-[0_0_20px_rgba(255,61,0,0.3)] hover:shadow-[0_0_30px_rgba(255,61,0,0.6)] transition-all">
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                <span className="relative font-display font-bold text-2xl tracking-wide flex items-center gap-3 group-hover:text-los-black transition-colors uppercase">
                  JUNTE-SE À ONDA <ArrowRight size={24} />
                </span>
             </button>
             
             <button className="flex items-center gap-4 group text-white hover:text-los-orange transition-colors">
                <div className="w-14 h-14 border border-white/20 rounded-full flex items-center justify-center group-hover:border-los-orange group-hover:bg-los-orange/10 transition-all">
                   <Play size={20} fill="currentColor" className="ml-1" />
                </div>
                <span className="font-display font-bold text-lg tracking-wider uppercase">ASSISTIR TRAILER</span>
             </button>
          </motion.div>
        </div>
      </div>

      {/* Navigation Indicators */}
      <div className="absolute bottom-12 right-6 md:right-12 z-20 flex flex-col items-end gap-8">
         <div className="flex gap-1">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 transition-all duration-300 skew-x-[-20deg] ${
                  currentSlide === index ? 'w-16 bg-los-orange shadow-[0_0_10px_#FF3D00]' : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
         </div>
      </div>
      
    </section>
  );
};

export default Hero;
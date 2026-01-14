import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Shield, Zap, Award } from 'lucide-react';
import { GlitchText } from './ui/GlitchText';

// TODO: Substitua esta URL pela URL do seu mockup sem fundo (PNG transparente)
const SHIRT_IMAGE_URL = "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2000&auto=format&fit=crop"; 

const ProductSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Scroll Progress for Parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Smooth scroll values
  const smoothProgress = useSpring(scrollYProgress, { damping: 15, stiffness: 100 });

  // 3D Transformations based on scroll
  // Scale: Starts at 0.8, grows to 1.2, then shrinks to 0.7 at the end
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1.2, 0.7]);
  
  // Opacity: Fades in (0-0.2), stays visible (0.2-0.8), fades out completely by 90% (0.8-0.9)
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 0.9], [0, 1, 1, 0]);

  // Rotation: Shirt rotates from side to front as it enters view
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], [45, 0, -45]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [10, 0, -10]);
  const y = useTransform(smoothProgress, [0, 1], [100, -100]);

  // Mouse move effect for interactive 3D
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    mouseX.set(x * 20); // Sensitivity
    mouseY.set(y * 20);
  };

  const combinedRotateY = useMotionTemplate`calc(${rotateY}deg + ${mouseX}deg)`;
  const combinedRotateX = useMotionTemplate`calc(${rotateX}deg + ${mouseY}deg * -1)`;

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-screen bg-los-gray overflow-hidden py-24 flex items-center clip-torn-top"
      onMouseMove={handleMouseMove}
    >
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-los-orange/10 via-transparent to-transparent opacity-50 blur-3xl" />
      
      {/* Tech Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
          backgroundSize: '50px 50px' 
        }} 
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Copy */}
          <div className="space-y-8 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[2px] bg-los-orange"></span>
                <span className="text-los-orange font-sans tracking-[0.2em] text-sm font-bold uppercase">
                  Official Gear
                </span>
              </div>
              
              <GlitchText 
                text="A CAMISA DE QUEM VIVE A LOS" 
                className="font-rama-style text-6xl md:text-8xl leading-[0.9] text-white mb-6 uppercase tracking-tighter"
              />
              
              <h3 className="text-2xl text-gray-300 font-sans font-medium max-w-lg leading-relaxed">
                Mais do que um uniforme. Um símbolo da nossa história dentro e fora do jogo.
              </h3>
            </motion.div>

            {/* Feature Points */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {[
                { icon: Shield, title: "Tecnologia Dry-Fit", desc: "Performance máxima em qualquer temperatura." },
                { icon: Zap, title: "Acabamento Premium", desc: "Detalhes holográficos exclusivos." },
                { icon: Award, title: "Edição Limitada", desc: "Série numerada 2024." },
              ].map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 border border-white/5 bg-white/5 hover:border-los-orange/50 transition-colors">
                  <feature.icon className="text-los-orange mt-1" size={20} />
                  <div>
                    <h4 className="font-rama-style text-lg text-white uppercase">{feature.title}</h4>
                    <p className="text-gray-400 text-xs font-sans">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-6"
            >
              <button className="group relative px-10 py-5 bg-white text-los-black font-rama-style text-2xl tracking-wider overflow-hidden hover:bg-los-orange hover:text-white transition-colors duration-300 clip-diagonal shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,61,0,0.4)]">
                <span className="relative flex items-center gap-3 z-10 uppercase">
                  VER CAMISA OFICIAL <ArrowRight size={24} />
                </span>
              </button>
              
              <div className="text-right hidden md:block">
                <p className="text-los-orange font-bold font-rama-style text-3xl">R$ 189,90</p>
                <p className="text-gray-500 text-sm font-sans">ou 3x de R$ 63,30</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Shirt Model (Simulated) */}
          <div className="relative h-[600px] flex items-center justify-center perspective-1000 order-1 lg:order-2">
             {/* Background glow behind shirt */}
             <motion.div 
               style={{ scale, opacity }}
               className="absolute w-[400px] h-[400px] bg-los-orange/20 rounded-full blur-[100px] -z-10" 
             />
             
             <motion.div
               style={{ 
                 rotateY: combinedRotateY, 
                 rotateX: combinedRotateX,
                 y,
                 scale,
                 opacity,
                 transformStyle: "preserve-3d"
               }}
               className="relative w-full max-w-md cursor-grab active:cursor-grabbing"
             >
                {/* The Shirt Image - Simulated 3D Plane */}
                <div className="relative z-10">
                  {/* Subtle lighting overlay that moves with rotation */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent z-20 pointer-events-none mix-blend-overlay rounded-lg" />
                  
                  <img 
                    src={SHIRT_IMAGE_URL} 
                    alt="Los Grandes 2024 Official Jersey" 
                    // Added drop-shadow for transparent PNGs and removed contrast filter to keep colors accurate
                    className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                    style={{ transform: "translateZ(20px)" }} 
                  />
                </div>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
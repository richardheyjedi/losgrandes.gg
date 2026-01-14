import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Crown, Ticket, ShoppingBag, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { GlitchText } from './ui/GlitchText';

const BENEFITS = [
  {
    id: 1,
    title: "ACESSO TOTAL",
    subtitle: "Bastidores & Conteúdo",
    description: "Entre no Discord exclusivo, assista treinos fechados e receba documentários dos bastidores antes de todo mundo.",
    icon: ShieldCheck,
    color: "from-blue-600 to-blue-900",
    // Replaced Arcade image with Backstage/Tech setup
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2678&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "LOOT EXCLUSIVO",
    subtitle: "Descontos & Drops",
    description: "15% OFF na loja oficial o ano todo. Acesso antecipado a drops limitados de uniformes e collabs.",
    icon: ShoppingBag,
    color: "from-los-orange to-red-900",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "EXPERIÊNCIAS",
    subtitle: "Events & Meet-ups",
    description: "Prioridade na compra de ingressos para finais, meet & greet com influenciadores e watch parties na GH.",
    icon: Ticket,
    color: "from-purple-600 to-purple-900",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2670&auto=format&fit=crop"
  }
];

const MembershipSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Background Opacity Text Animation
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.2]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-los-black">
      
      {/* Sticky Wrapper */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* Ambient Background */}
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-los-orange/5 rounded-full blur-[150px]" />
        </div>

        {/* Massive Background Text "JOGA JUNTO" */}
        <motion.div 
           style={{ opacity: textOpacity, scale: textScale }}
           className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
        >
           <h1 className="font-display font-bold text-[15vw] leading-none text-white/5 text-center select-none uppercase">
              JOGA<br/>JUNTO
           </h1>
        </motion.div>

        {/* Header Content */}
        <div className="relative z-10 text-center mb-8 md:mb-12 mt-8 px-6">
           <div className="inline-flex items-center gap-2 px-3 py-1 border border-los-orange/30 rounded-full bg-los-orange/10 mb-6 backdrop-blur-md">
              <Crown size={14} className="text-los-orange" />
              <span className="text-xs font-mono text-los-orange tracking-widest uppercase">Member Club</span>
           </div>
           
           <GlitchText 
             text="SÓCIO TORCEDOR LOS"
             className="font-display font-bold text-5xl md:text-7xl text-white mb-4 uppercase tracking-tight"
           />
           
           <p className="text-gray-400 font-sans max-w-lg mx-auto text-lg">
             Vantagens exclusivas para quem joga junto com a gente.
           </p>
        </div>

        {/* Stacked Cards Container */}
        <div className="relative w-full max-w-md h-[400px] md:h-[500px] flex items-center justify-center z-10 px-6">
           {BENEFITS.map((card, index) => {
             // Calculate range for each card based on total scroll height
             // Total 3 cards. 
             // Card 1: 0.1 to 1.0
             // Card 2: 0.35 to 1.0
             // Card 3: 0.6 to 1.0
             const start = 0.1 + (index * 0.25);
             const end = 1;
             
             return (
               <MembershipCard 
                 key={card.id} 
                 data={card} 
                 index={index} 
                 progress={scrollYProgress}
                 range={[start, 1]}
                 total={BENEFITS.length}
               />
             );
           })}
        </div>

        {/* Bottom CTA Area */}
        <motion.div 
           style={{ 
             opacity: useTransform(scrollYProgress, [0.85, 0.95], [0, 1]),
             y: useTransform(scrollYProgress, [0.85, 0.95], [50, 0]) 
           }}
           className="relative z-20 mt-12 text-center px-6"
        >
           <p className="text-gray-500 font-mono text-sm mb-6 uppercase tracking-widest">
              Benefícios, experiências e acesso especial ao universo da LOS.
           </p>
           
           <button className="group relative px-12 py-5 bg-white text-los-black font-display font-bold text-2xl tracking-wider overflow-hidden hover:bg-los-orange hover:text-white transition-colors duration-300 clip-diagonal shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,61,0,0.5)]">
              <span className="relative flex items-center gap-3 z-10 uppercase">
                CONHECER O PROGRAMA <ArrowRight size={24} />
              </span>
           </button>
           
           <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-600 font-mono">
              <Star size={12} className="text-los-orange" />
              A partir de R$ 9,90/mês
           </div>
        </motion.div>

      </div>
    </section>
  );
};

interface CardProps {
  data: typeof BENEFITS[0];
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  total: number;
}

const MembershipCard: React.FC<CardProps> = ({ data, index, progress, range, total }) => {
  // Animation logic
  // Opacity: Fades in quickly when range starts
  const opacity = useTransform(progress, [range[0], range[0] + 0.1], [0, 1]);
  
  // Y position: Slides up from bottom
  const y = useTransform(progress, [range[0], range[0] + 0.1], [100, 0]);
  
  // Scale: As newer cards come in (progress > next card start), this card scales down slightly to create stack effect
  // We need to know when the NEXT card starts. 
  const nextStart = range[0] + 0.25; 
  const scale = useTransform(progress, [nextStart, nextStart + 0.2], [1, 0.95 - (index * 0.05)]);
  
  // Brightness/Filter: Fade out previous cards slightly
  const filter = useTransform(progress, [nextStart, nextStart + 0.2], ["brightness(1)", "brightness(0.5)"]);

  // Rotation: Alternate slight rotation for messy stack feel
  const rotate = index % 2 === 0 ? 2 : -2;

  return (
    <motion.div
      style={{ 
        opacity, 
        y, 
        scale, 
        filter,
        rotate: `${rotate}deg`,
        zIndex: index 
      }}
      className="absolute w-full max-w-sm aspect-[3/4] md:aspect-[4/5] rounded-xl border border-white/10 overflow-hidden shadow-2xl bg-los-gray"
    >
      {/* Card Visual Background */}
      <div className="absolute inset-0">
        <img src={data.image} alt="" className="w-full h-full object-cover opacity-40 mix-blend-luminosity" />
        <div className={`absolute inset-0 bg-gradient-to-t ${data.color} opacity-80 mix-blend-multiply`} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-los-black/50 to-los-black" />
      </div>

      {/* Card Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between">
         {/* Top: Header */}
         <div className="flex justify-between items-start">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-lg text-white border border-white/10">
               <data.icon size={24} />
            </div>
            <span className="font-mono text-4xl font-bold text-white/10">0{data.id}</span>
         </div>

         {/* Bottom: Info */}
         <div>
            <span className="inline-block px-2 py-1 bg-los-orange text-white text-[10px] font-bold uppercase tracking-wider mb-3">
              {data.subtitle}
            </span>
            <h3 className="font-display font-bold text-4xl text-white mb-3 uppercase leading-[0.9]">
               {data.title}
            </h3>
            <div className="h-1 w-12 bg-white/20 mb-4" />
            <p className="font-sans text-gray-300 text-sm leading-relaxed">
               {data.description}
            </p>
         </div>
      </div>
      
      {/* Holographic Border/Sheen */}
      <div className="absolute inset-0 border-2 border-white/5 rounded-xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-50" />

    </motion.div>
  );
};

export default MembershipSection;
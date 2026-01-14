import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Target, Zap, Users, Plus, BarChart2, Cpu, Smartphone } from 'lucide-react';
import { GlitchText } from './ui/GlitchText';

// Updated Data with more abstract/high-end imagery
const PARTNERS = [
  {
    id: "partner-1",
    name: "ESTRELABET",
    category: "NAMING RIGHTS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/EstrelaBet_logo.svg/2560px-EstrelaBet_logo.svg.png",
    // Image: Stadium/Crowd energy (Representing betting excitement)
    bgImage: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2667&auto=format&fit=crop", 
    caseTitle: "A CASA DAS APOSTAS GAMER",
    description: "Redefinindo o engajamento com a 'Arena Estrela'. Um ecossistema onde cada kill na live vira uma oportunidade, conectando a paixão do torcedor com a emoção do jogo em tempo real.",
    statValue: "2.5M",
    statLabel: "Fãs Impactados/Mês",
    icon: Target,
    color: "#FBBF24" // Gold/Yellow ish
  },
  {
    id: "partner-2",
    name: "LENOVO LEGION",
    category: "TECH PARTNER",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Lenovo_logo_2015.svg/2560px-Lenovo_logo_2015.svg.png",
    // Image: High-tech hardware/Cyberpunk vibes
    bgImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
    caseTitle: "PERFORMANCE ABSOLUTA",
    description: "O 'Legion Lab' é o coração pulsante da nossa GH. Hardware de última geração que eliminou latência e permitiu a análise de dados biométricos dos atletas em tempo real.",
    statValue: "-15ms",
    statLabel: "Redução de Latência",
    icon: Cpu,
    color: "#3B82F6" // Blue
  },
  {
    id: "partner-3",
    name: "KWAI",
    category: "MEDIA PARTNER",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Kwai_logo.svg/1200px-Kwai_logo.svg.png",
    // Image: Studio/Content Creation/Neon
    bgImage: "https://images.unsplash.com/photo-1535016120720-40c6874c3b13?q=80&w=2664&auto=format&fit=crop",
    caseTitle: "FÁBRICA DE VIRAIS",
    description: "Do highlight ao trending topic. Nossa parceria exclusiva de conteúdo curto não apenas entretém, mas descobre novos talentos da comunidade através do programa 'Kwai Selection'.",
    statValue: "500M+",
    statLabel: "Views Totais",
    icon: Smartphone,
    color: "#FF8F00" // Orange-ish
  }
];

const PartnersSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>("partner-1"); // Start with one active for visual impact

  return (
    <section className="relative py-32 bg-los-black min-h-screen flex flex-col justify-center overflow-hidden">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-los-black">
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] opacity-20" />
         <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-los-black via-transparent to-los-black pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col h-full">
        
        {/* Header Section */}
        <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-los-orange shadow-[0_0_15px_#FF3D00]" />
              <span className="text-los-orange font-sans font-bold tracking-[0.2em] text-xs uppercase">
                Aliança Estratégica
              </span>
            </div>
            
            <GlitchText 
              text="NOSSOS PARCEIROS" 
              className="font-display font-bold text-5xl md:text-7xl text-white leading-none tracking-tight uppercase"
            />
          </div>

          <div className="hidden md:block text-right max-w-sm">
             <p className="text-gray-400 font-sans text-sm border-r-2 border-white/10 pr-4 leading-relaxed">
               Marcas que não apenas patrocinam, mas co-criam o futuro dos esports junto com a LOS.
             </p>
          </div>
        </div>

        {/* The Monolith Accordion */}
        <div className="flex flex-col lg:flex-row gap-2 h-[650px] w-full">
          {PARTNERS.map((partner) => (
            <PartnerMonolith 
              key={partner.id} 
              data={partner} 
              isActive={activeId === partner.id}
              onClick={() => setActiveId(activeId === partner.id ? null : partner.id)}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

interface PartnerMonolithProps {
  data: typeof PARTNERS[0];
  isActive: boolean;
  onClick: () => void;
}

const PartnerMonolith: React.FC<PartnerMonolithProps> = ({ data, isActive, onClick }) => {
  return (
    <motion.div
      layout
      onClick={onClick}
      className={`
        relative overflow-hidden cursor-pointer group transition-all duration-500 ease-in-out border-r border-white/5 last:border-r-0 lg:border-r lg:last:border-r-0
        ${isActive ? 'lg:flex-[4] flex-[3]' : 'lg:flex-[0.5] flex-[0.5] hover:lg:flex-[0.7]'}
        border-y border-white/10 lg:border-y-0
      `}
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
         <motion.div 
           className="absolute inset-0 bg-cover bg-center"
           style={{ backgroundImage: `url(${data.bgImage})` }}
           animate={{ 
             scale: isActive ? 1.1 : 1,
             filter: isActive ? "grayscale(0%) brightness(0.4)" : "grayscale(100%) brightness(0.15)"
           }}
           transition={{ duration: 0.8 }}
         />
         {/* Noise Overlay */}
         <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-overlay" />
         
         {/* Gradient Overlays */}
         <div className="absolute inset-0 bg-gradient-to-t from-los-black via-transparent to-black/80" />
         <div className={`absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 bg-gradient-to-r from-${data.color} to-transparent mix-blend-color-dodge`} />
      </div>

      {/* Active Scanline Border */}
      {isActive && (
         <>
            <motion.div 
               layoutId="active-highlight"
               className="absolute top-0 left-0 w-full h-[2px] bg-los-orange z-50 shadow-[0_0_20px_#FF3D00]"
            />
            <div className="absolute inset-0 border border-white/5 z-20 pointer-events-none">
               <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-los-orange" />
               <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-los-orange" />
            </div>
         </>
      )}

      {/* Content Layer */}
      <div className="absolute inset-0 z-10 p-6 md:p-10 flex flex-col">
         
         {/* Header Row */}
         <div className="flex justify-between items-start">
            <span className={`font-mono text-[10px] tracking-widest border px-2 py-1 backdrop-blur-md transition-colors ${isActive ? 'text-los-orange border-los-orange/30 bg-black/50' : 'text-gray-500 border-white/10'}`}>
               {data.category}
            </span>
            
            <motion.button 
               animate={{ rotate: isActive ? 135 : 0 }}
               className="text-white/30 hover:text-white transition-colors"
            >
               <Plus size={24} />
            </motion.button>
         </div>

         {/* --- INACTIVE STATE CONTENT (Vertical Text) --- */}
         {!isActive && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               {/* Desktop: Vertical Text */}
               <div className="hidden lg:block transform -rotate-90 whitespace-nowrap">
                  <h3 className="font-display font-bold text-4xl text-white/20 tracking-widest group-hover:text-white transition-colors duration-500 uppercase">
                     {data.name}
                  </h3>
               </div>
               {/* Mobile: Horizontal Text */}
               <div className="block lg:hidden">
                  <h3 className="font-display font-bold text-3xl text-white/40 group-hover:text-white transition-colors uppercase">
                     {data.name}
                  </h3>
               </div>
            </div>
         )}

         {/* --- ACTIVE STATE CONTENT --- */}
         <AnimatePresence>
            {isActive && (
               <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="flex-1 flex flex-col justify-end"
               >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
                     
                     {/* Brand Identity */}
                     <div className="lg:col-span-4 space-y-6">
                        <div className="h-20 flex items-center">
                           <img 
                              src={data.logo} 
                              alt={data.name} 
                              className="max-h-full max-w-[200px] object-contain filter brightness-0 invert drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" 
                           />
                        </div>
                        
                        {/* Stat Box */}
                        <div className="bg-white/5 border border-white/10 p-6 backdrop-blur-sm relative overflow-hidden group/stat">
                           <div className="absolute top-0 right-0 p-2 text-white/10 group-hover/stat:text-los-orange transition-colors">
                              <data.icon size={24} />
                           </div>
                           <p className="font-display font-bold text-4xl text-white mb-1 group-hover/stat:scale-105 transition-transform origin-left">
                              {data.statValue}
                           </p>
                           <p className="font-mono text-xs text-gray-400 uppercase tracking-wider">
                              {data.statLabel}
                           </p>
                           <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                              <div className="h-full bg-los-orange w-3/4 shadow-[0_0_10px_#FF3D00]" />
                           </div>
                        </div>
                     </div>

                     {/* Narrative Content */}
                     <div className="lg:col-span-8 border-l border-white/10 pl-0 lg:pl-10 space-y-6">
                        <div>
                           <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-2 leading-[0.9] uppercase">
                              {data.caseTitle}
                           </h2>
                           <div className="h-1 w-20 bg-gradient-to-r from-los-orange to-transparent mt-4 mb-6" />
                        </div>
                        
                        <p className="font-sans text-gray-300 text-lg leading-relaxed max-w-2xl">
                           {data.description}
                        </p>

                        <div className="pt-4 flex items-center gap-6">
                           <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-display font-bold tracking-wide hover:bg-los-orange hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] uppercase">
                              VER ATIVAÇÕES <ArrowUpRight size={18} />
                           </button>
                           
                           <div className="flex items-center gap-2 text-sm font-mono text-gray-500">
                              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                              Parceria Ativa
                           </div>
                        </div>
                     </div>
                  </div>
               </motion.div>
            )}
         </AnimatePresence>

      </div>
    </motion.div>
  );
};

export default PartnersSection;
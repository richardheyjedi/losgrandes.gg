import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, ArrowUpRight } from 'lucide-react';
import { GlitchText } from './ui/GlitchText';

interface NewsItem {
  id: string;
  category: string;
  title: string;
  date: string;
  image: string;
}

const NEWS_DATA: NewsItem[] = [
  {
    id: '1',
    category: 'CORPORATIVO',
    title: "NOVA SEDE EM LOS ANGELES",
    date: "14 MAR 2025",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: '2',
    category: 'CS2',
    title: "MUDANÇAS NA LINE-UP",
    date: "12 MAR 2025",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: '3',
    category: 'VALORANT',
    title: "VITÓRIA CONTRA A LOUD",
    date: "01 MAR 2025",
    image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=2684&auto=format&fit=crop",
  }
];

const NewsSection: React.FC = () => {
  return (
    <section className="relative py-32 bg-los-silver text-los-black clip-torn-top">
      
      {/* Wireframe/Glitch Background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-full bg-[linear-gradient(45deg,#000_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b-4 border-los-black pb-8">
          <div>
             <span className="block font-sans font-bold text-los-orange tracking-[0.2em] text-sm uppercase mb-2">
                Ultimas Noticias
             </span>
             <GlitchText 
                text="NEWSROOM" 
                className="font-rama-style text-7xl md:text-9xl text-los-black leading-[0.85] tracking-tighter"
             />
          </div>
          <a href="#" className="flex items-center gap-2 font-rama-style text-2xl hover:text-los-orange transition-colors">
             VER TUDO <ArrowRight size={24} />
          </a>
        </div>

        {/* Poster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {NEWS_DATA.map((news, index) => (
              <NewsPoster key={news.id} news={news} index={index} />
           ))}
        </div>

      </div>
    </section>
  );
};

const NewsPoster: React.FC<{ news: NewsItem; index: number }> = ({ news, index }) => {
   return (
      <motion.div 
         initial={{ opacity: 0, y: 50 }}
         whileInView={{ opacity: 1, y: 0 }}
         transition={{ delay: index * 0.1, duration: 0.5 }}
         className="group relative bg-los-black h-[500px] flex flex-col p-2 shadow-[10px_10px_0px_#FF3D00] hover:shadow-[15px_15px_0px_#000] transition-shadow duration-300"
      >
         {/* Image Area */}
         <div className="relative h-3/5 overflow-hidden mb-2">
            <img 
               src={news.image} 
               alt={news.title} 
               className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500" 
            />
            <div className="absolute top-4 left-4 bg-los-orange text-white px-2 py-1 font-mono text-xs font-bold uppercase">
               {news.category}
            </div>
         </div>

         {/* Text Area */}
         <div className="h-2/5 bg-white p-6 flex flex-col justify-between relative overflow-hidden">
            {/* Torn Edge Effect CSS would go here, simplified with border for now */}
            <div className="absolute top-0 left-0 w-full h-[4px] bg-los-black" />
            
            <div>
               <div className="flex items-center gap-2 text-gray-500 font-mono text-xs mb-3">
                  <Calendar size={12} /> {news.date}
               </div>
               <h3 className="font-rama-style text-4xl text-los-black leading-[0.9] group-hover:text-los-orange transition-colors uppercase">
                  {news.title}
               </h3>
            </div>

            <div className="flex justify-between items-center border-t-2 border-los-black pt-4">
               <span className="font-mono text-xs font-bold text-los-black uppercase">Ler Artigo</span>
               <div className="bg-los-black text-white p-2 rounded-full group-hover:bg-los-orange transition-colors">
                  <ArrowUpRight size={16} />
               </div>
            </div>
         </div>
      </motion.div>
   );
};

export default NewsSection;
import React from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: React.ElementType;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ text, className = "", as: Component = "h1" }) => {
  return (
    <div className="relative inline-block group cursor-default">
      <Component className={`relative z-10 ${className}`}>
        {text}
      </Component>
      {/* Glitch Layer 1 - Red/Orange shift */}
      <Component 
        className={`absolute top-0 left-0 -z-10 opacity-0 group-hover:opacity-70 group-hover:animate-[glitch_0.4s_infinite] text-los-orange translate-x-[2px] ${className}`}
        aria-hidden="true"
      >
        {text}
      </Component>
      {/* Glitch Layer 2 - Cyan/White shift */}
      <Component 
        className={`absolute top-0 left-0 -z-10 opacity-0 group-hover:opacity-70 group-hover:animate-[glitch_0.3s_infinite_reverse] text-white translate-x-[-2px] ${className}`}
        aria-hidden="true"
      >
        {text}
      </Component>
    </div>
  );
};
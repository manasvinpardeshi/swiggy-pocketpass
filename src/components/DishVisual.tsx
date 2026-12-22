import React, { useState } from 'react';
import {
  Coffee,
  Flame,
  Salad,
  Sandwich,
  Soup,
  UtensilsCrossed,
} from 'lucide-react';

interface DishVisualProps {
  image?: string;
  alt: string;
  category?: string;
  gradientFrom: string;
  gradientTo: string;
  className?: string;
  compact?: boolean;
}

const getCategoryVisual = (category = '', alt = '') => {
  const key = `${category} ${alt}`.toLowerCase();
  if (key.includes('poha') || key.includes('chai') || key.includes('coffee')) {
    return { Icon: Coffee, accent: '#D97706', label: 'Warm Tiffin & Chai', emoji: '☕' };
  }
  if (key.includes('roll') || key.includes('wrap') || key.includes('sandwich')) {
    return { Icon: Sandwich, accent: '#1BA672', label: 'Fresh Grilled Roll', emoji: '🌯' };
  }
  if (key.includes('salad') || key.includes('sprout') || key.includes('protein')) {
    return { Icon: Salad, accent: '#1BA672', label: 'High-Protein Bowl', emoji: '🥗' };
  }
  if (key.includes('chole') || key.includes('kulcha') || key.includes('keema')) {
    return { Icon: Flame, accent: '#FF5200', label: 'Hot North Indian', emoji: '🫓' };
  }
  if (key.includes('biryani') || key.includes('dum') || key.includes('rice')) {
    return { Icon: Soup, accent: '#D97706', label: 'Aromatic Dum Box', emoji: '🍚' };
  }
  return { Icon: UtensilsCrossed, accent: '#FF5200', label: 'Campus Special', emoji: '🍽️' };
};

export const DishVisual: React.FC<DishVisualProps> = ({
  image,
  alt,
  category,
  gradientFrom,
  gradientTo,
  className = '',
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      />
    );
  }

  const { Icon, accent, label } = getCategoryVisual(category, alt);

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 25%, #FFFFFF 0%, ${gradientFrom} 48%, ${gradientTo} 100%)`,
      }}
    >
      {/* Subtle culinary dot texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(rgba(27,28,36,0.16) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
        aria-hidden="true"
      />
      {/* Overhead ceramic plate silhouette matching Swiggy circular food style */}
      <div
        className={`relative flex items-center justify-center rounded-full bg-white/92 shadow-xl shadow-black/10 ring-1 ring-black/5 transition-transform duration-500 group-hover:scale-105 ${
          compact ? 'h-12 w-12' : 'h-28 w-28 sm:h-32 sm:w-32'
        }`}
      >
        <div
          className={`flex flex-col items-center justify-center rounded-full border-2 border-dashed ${
            compact ? 'h-9 w-9' : 'h-22 w-22 sm:h-24 sm:w-24'
          }`}
          style={{ borderColor: `${accent}55`, backgroundColor: `${gradientFrom}88` }}
        >
          <Icon className={compact ? 'h-4.5 w-4.5' : 'h-9 w-9'} style={{ color: accent }} />
          {!compact && (
            <span
              className="mt-1 px-2 text-center text-[9px] font-extrabold uppercase tracking-wider leading-tight"
              style={{ color: accent }}
            >
              {category || label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

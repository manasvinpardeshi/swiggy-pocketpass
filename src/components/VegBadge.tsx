import React from 'react';
import { DietType } from '../types/pocketpass';

interface VegBadgeProps {
  diet: DietType;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export const VegBadge: React.FC<VegBadgeProps> = ({ diet, size = 'sm', showLabel = false }) => {
  const box = size === 'sm' ? 'h-3.5 w-3.5 rounded-[3px]' : 'h-4 w-4 rounded-[4px]';
  const dot = size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2';

  const config =
    diet === 'veg'
      ? { border: 'border-[#1BA672]', fill: 'bg-[#1BA672]', text: 'text-[#1BA672]', label: 'Veg' }
      : diet === 'egg'
      ? { border: 'border-[#D97706]', fill: 'bg-[#D97706]', text: 'text-[#B45309]', label: 'Egg' }
      : { border: 'border-[#E43B4F]', fill: 'bg-[#E43B4F]', text: 'text-[#C81E35]', label: 'Non-Veg' };

  return (
    <span className="inline-flex items-center gap-1.5" title={config.label}>
      <span
        className={`inline-flex shrink-0 items-center justify-center border-[1.5px] bg-white ${box} ${config.border}`}
        aria-label={config.label}
      >
        {diet === 'non-veg' ? (
          <svg viewBox="0 0 10 10" className={size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5'}>
            <polygon points="5,1.2 9,8.5 1,8.5" fill="#E43B4F" />
          </svg>
        ) : (
          <span className={`rounded-full ${dot} ${config.fill}`} />
        )}
      </span>
      {showLabel && <span className={`text-[11px] font-semibold ${config.text}`}>{config.label}</span>}
    </span>
  );
};

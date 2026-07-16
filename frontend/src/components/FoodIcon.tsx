import React from 'react';
import { useKostaMode } from '../context/KostaModeContext';
import { getFoodIconSrc, KOSTA_ICON } from '../foodIcons';

type FoodIconProps = {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const SIZE_CLASS = {
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-16 h-16 sm:w-20 sm:h-20',
} as const;

const FoodIcon: React.FC<FoodIconProps> = ({ name, size = 'md', className = '' }) => {
  const { kostaMode } = useKostaMode();
  const src = kostaMode ? KOSTA_ICON : getFoodIconSrc(name);

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`${SIZE_CLASS[size]} rounded-full object-cover flex-shrink-0 ${className}`}
    />
  );
};

export default FoodIcon;

import React from 'react';

interface BadgeProps {
  variant?: 'new' | 'sale' | 'numeric';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'new', children, className = '' }) => {
  if (variant === 'numeric') {
    return (
      <span
        className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-[2px] bg-[#292929] text-[#FFFFFF] text-[10px] font-semibold leading-none tabular-nums ${className}`}
      >
        {children}
      </span>
    );
  }

  const styles =
    variant === 'sale'
      ? 'bg-[#45352F] text-[#F8F5F0]'
      : 'bg-[#FFFFFF]/95 text-[#292929] border border-[#E8DED2]';

  return (
    <span
      className={`inline-block px-2 py-1 rounded-[2px] text-[10px] font-medium tracking-[0.8px] uppercase leading-none ${styles} ${className}`}
    >
      {children}
    </span>
  );
};

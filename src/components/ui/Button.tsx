import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  iconLeft,
  iconRight,
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer aura-transition-state disabled:opacity-45 disabled:cursor-not-allowed';

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-[#292929] text-[#FFFFFF] border border-[#292929] rounded-[2px] type-label-lg hover:bg-[#45352F] hover:border-[#45352F]',
    secondary:
      'bg-transparent text-[#292929] border border-[#292929] rounded-[2px] type-label-lg hover:bg-[#292929] hover:text-[#FFFFFF]',
    inverse:
      'bg-[#F8F5F0] text-[#292929] border border-[#F8F5F0] rounded-[2px] type-label-lg hover:bg-[#FFFFFF]',
    ghost:
      'bg-transparent text-[#292929] border border-transparent rounded-[2px] type-label-lg hover:text-[#745754]',
    icon:
      'bg-transparent text-[#292929] border border-transparent rounded-[2px] hover:bg-[#EAE4DC] min-w-[44px] min-h-[44px] p-2',
  };

  const sizeClasses: Record<ButtonSize, string> = {
    sm: variant === 'icon' ? 'h-[40px] w-[40px]' : 'min-h-[40px] px-4 py-2',
    md: variant === 'icon' ? 'h-[44px] w-[44px]' : 'min-h-[44px] px-6 py-3',
    lg: variant === 'icon' ? 'h-[48px] w-[48px]' : 'min-h-[50px] px-8 py-3.5',
  };

  return (
    <button
      type={type}
      className={`${base} ${variantClasses[variant]} ${sizeClasses[size]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {iconLeft && <span className="inline-flex shrink-0">{iconLeft}</span>}
      {children}
      {iconRight && <span className="inline-flex shrink-0">{iconRight}</span>}
    </button>
  );
};

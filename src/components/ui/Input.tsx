import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, iconLeft, iconRight, id, className = '', ...props }, ref) => {
    const inputId = id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block type-label-md text-[#4F4541] mb-2">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {iconLeft && (
            <span className="pointer-events-none absolute left-3.5 text-[#817570] flex items-center">
              {iconLeft}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`w-full min-h-[44px] bg-[#FFFFFF] text-[#292929] placeholder:text-[#817570] type-body-md rounded-[2px] border ${
              error ? 'border-[#BA1A1A]' : 'border-[#E8DED2] focus:border-[#292929]'
            } focus:outline-none aura-transition-state ${iconLeft ? 'pl-10' : 'pl-3.5'} ${
              iconRight ? 'pr-10' : 'pr-3.5'
            } py-2.5 ${className}`}
            {...props}
          />
          {iconRight && (
            <span className="absolute right-3.5 text-[#817570] flex items-center">{iconRight}</span>
          )}
        </div>
        {error && <p className="mt-1.5 type-body-sm text-[#BA1A1A]">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

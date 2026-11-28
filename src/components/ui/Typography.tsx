import React from 'react';

type TypographyVariant =
  | 'display-lg'
  | 'display-md'
  | 'headline-lg'
  | 'headline-md'
  | 'headline-sm'
  | 'title-lg'
  | 'title-md'
  | 'title-sm'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'label-lg'
  | 'label-md'
  | 'label-sm';

type ElementTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant: TypographyVariant;
  as?: ElementTag;
}

const DEFAULT_TAG: Record<TypographyVariant, ElementTag> = {
  'display-lg': 'h1',
  'display-md': 'h2',
  'headline-lg': 'h2',
  'headline-md': 'h3',
  'headline-sm': 'h3',
  'title-lg': 'h4',
  'title-md': 'h4',
  'title-sm': 'span',
  'body-lg': 'p',
  'body-md': 'p',
  'body-sm': 'p',
  'label-lg': 'span',
  'label-md': 'span',
  'label-sm': 'span',
};

export const Typography: React.FC<TypographyProps> = ({
  variant,
  as,
  className = '',
  children,
  ...props
}) => {
  const Component = as || DEFAULT_TAG[variant];
  return (
    <Component className={`type-${variant} ${className}`} {...props}>
      {children}
    </Component>
  );
};

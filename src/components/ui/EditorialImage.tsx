import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  objectPosition?: string;
  imageScaleClass?: string;
  zoomOnHover?: boolean;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  objectPosition = '50% 20%',
  imageScaleClass = '',
  zoomOnHover = false,
  priority = false,
  className = '',
  fallbackLabel = 'AURA Studio',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-[#EAE4DC] text-[#4F4541] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-lg tracking-wide text-[#292929]">{fallbackLabel}</span>
        <span className="type-body-sm text-[#817570] mt-1">Editorial Lookbook</span>
      </div>
    );
  }

  return (
    <div className={`w-full h-full overflow-hidden bg-[#EAE4DC] ${className}`}>
      <div
        className={`w-full h-full ${
          zoomOnHover ? 'aura-image-zoom group-hover:scale-[1.03]' : ''
        }`}
      >
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`w-full h-full object-cover ${imageScaleClass}`}
        />
      </div>
    </div>
  );
};

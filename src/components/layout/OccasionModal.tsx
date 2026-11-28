import React, { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { OCCASION_EDITS, PRODUCTS, formatBDT, getEffectivePrice } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';

export const OccasionModal: React.FC = () => {
  const { occasionOpen, setOccasionOpen, navigate } = useStore();
  const [selectedId, setSelectedId] = useState<(typeof OCCASION_EDITS)[number]['id']>('office');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && occasionOpen) setOccasionOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [occasionOpen, setOccasionOpen]);

  if (!occasionOpen) return null;

  const activeOccasion = OCCASION_EDITS.find((o) => o.id === selectedId) ?? OCCASION_EDITS[0];
  const recommendedProducts = activeOccasion.recommendedSlugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Find Your Style Occasion Edit"
    >
      <div className="fixed inset-0 bg-[#292929]/40" onClick={() => setOccasionOpen(false)} />

      <div className="relative z-10 w-full max-w-[820px] bg-[#FFFFFF] border border-[#E8DED2] rounded-[2px] max-h-[90vh] overflow-y-auto aura-drawer-enter">
        <div className="px-6 py-5 border-b border-[#E8DED2] flex items-center justify-between">
          <div>
            <p className="type-label-md text-[#817570]">Curated Wardrobe Guide</p>
            <h2 className="type-headline-sm text-[#292929] mt-0.5">Find Your Style</h2>
          </div>
          <button
            type="button"
            onClick={() => setOccasionOpen(false)}
            aria-label="Close style finder"
            className="w-[44px] h-[44px] -mr-2 flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] rounded-[2px] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Occasion Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {OCCASION_EDITS.map((occasion) => {
              const active = occasion.id === selectedId;
              return (
                <button
                  key={occasion.id}
                  type="button"
                  onClick={() => setSelectedId(occasion.id)}
                  className={`min-h-[48px] px-4 py-3 text-left rounded-[2px] border aura-transition-state cursor-pointer ${
                    active
                      ? 'bg-[#292929] text-[#FFFFFF] border-[#292929]'
                      : 'bg-[#F8F5F0] text-[#292929] border-[#E8DED2] hover:border-[#292929]'
                  }`}
                >
                  <span className="block type-title-sm">{occasion.title}</span>
                </button>
              );
            })}
          </div>

          <p className="type-body-md text-[#4F4541]">{activeOccasion.subtitle}</p>

          {/* Curated 3-Piece Edit */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {recommendedProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  setOccasionOpen(false);
                  navigate({ page: 'product', slug: product.slug });
                }}
                className="group text-left flex flex-col cursor-pointer"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#EAE4DC]">
                  <img
                    src={product.images[0].src}
                    alt={product.images[0].alt}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: product.images[0].objectPosition || '50% 15%' }}
                    className={`w-full h-full object-cover aura-image-zoom group-hover:scale-[1.03] ${
                      product.images[0].imageScaleClass || ''
                    }`}
                  />
                </div>
                <span className="mt-2.5 type-title-md text-[#292929] group-hover:text-[#745754]">
                  {product.name}
                </span>
                <span className="type-body-sm text-[#4F4541] tabular-nums">
                  {formatBDT(getEffectivePrice(product))}
                </span>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E8DED2] flex justify-end">
            <button
              type="button"
              onClick={() => {
                setOccasionOpen(false);
                navigate({ page: 'shop' }, {});
              }}
              className="inline-flex items-center gap-2 type-label-lg text-[#292929] hover:text-[#745754] cursor-pointer"
            >
              VIEW FULL COLLECTION
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

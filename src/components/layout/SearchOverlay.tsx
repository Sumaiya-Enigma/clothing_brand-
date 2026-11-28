import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS, formatBDT, getEffectivePrice } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { Input } from '../ui/Input';

const QUICK_TERMS = ['Linen', 'Dress', 'Kurti', 'Waistcoat', 'Trousers', 'Breathable'];

export const SearchOverlay: React.FC = () => {
  const { searchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.comfortTags.some((t) => t.toLowerCase().includes(q)) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalog"
    >
      <div className="fixed inset-0 bg-[#292929]/35" onClick={() => setSearchOpen(false)} />

      <div className="relative z-10 bg-[#FFFFFF] border-b border-[#E8DED2] aura-drawer-enter">
        <div className="aura-container py-6 lg:py-8">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search linen shirts, pleated dresses, cotton-silk kurtis..."
                iconLeft={<Search className="w-4 h-4" strokeWidth={1.6} />}
                aria-label="Search AURA Studio"
              />
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="w-[44px] h-[44px] flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] rounded-[2px] cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Quick Search Terms — unboxed quiet text buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="type-label-md text-[#817570]">Popular</span>
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="type-body-sm text-[#4F4541] hover:text-[#292929] underline-offset-4 hover:underline cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="mt-6 pt-6 border-t border-[#E8DED2]">
            <p className="type-label-md text-[#817570] mb-4">
              {query.trim()
                ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for “${query}”`
                : 'Suggested Pieces'}
            </p>

            {matches.length === 0 ? (
              <p className="type-body-md text-[#4F4541] py-6">
                No garments matched that search. Try “linen”, “dress”, “kurti”, or “trousers”.
              </p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
                {matches.slice(0, 4).map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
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
                        className="w-full h-full object-cover aura-image-zoom group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="mt-2 type-title-md text-[#292929] group-hover:text-[#745754] line-clamp-1">
                      {product.name}
                    </span>
                    <span className="type-body-sm text-[#4F4541] tabular-nums">
                      {formatBDT(getEffectivePrice(product))}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

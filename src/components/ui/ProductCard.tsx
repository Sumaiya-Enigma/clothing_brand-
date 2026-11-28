import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Product, SizeCode, formatBDT, getVariantStock } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { Badge } from './Badge';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, addToBag, toggleWishlist, isWishlisted } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images[0];

  const handleQuickAdd = (e: React.MouseEvent, size: SizeCode) => {
    e.stopPropagation();
    addToBag(product, selectedColor, size, 1, true);
  };

  const handleOpenProduct = () => {
    navigate({ page: 'product', slug: product.slug });
  };

  return (
    <article className="group flex flex-col bg-transparent">
      {/* Flush 3:4 Editorial Frame — flat, zero drop shadow */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#EAE4DC]">
        <button
          type="button"
          onClick={handleOpenProduct}
          className="block w-full h-full text-left cursor-pointer focus-visible:outline-offset-[-2px]"
          aria-label={`View ${product.name}`}
        >
          <EditorialImage
            src={primaryImage.src}
            alt={primaryImage.alt}
            objectPosition={primaryImage.objectPosition}
            imageScaleClass={primaryImage.imageScaleClass}
            zoomOnHover
            fallbackLabel={product.name}
          />
        </button>

        {/* Maximum 1 subtle architectural tag */}
        {product.badge && (
          <div className="pointer-events-none absolute top-3 left-3">
            <Badge variant={product.badge === 'SALE' ? 'sale' : 'new'}>{product.badge}</Badge>
          </div>
        )}

        {/* Wishlist toggle — 44px accessible touch target */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          className="absolute top-1.5 right-1.5 w-[44px] h-[44px] flex items-center justify-center text-[#292929] hover:text-[#745754] aura-transition-state cursor-pointer"
        >
          <Heart
            className="w-[18px] h-[18px]"
            strokeWidth={1.6}
            fill={wishlisted ? '#292929' : 'rgba(255,255,255,0.65)'}
          />
        </button>

        {/* Quick Add Size Reveal on Hover / Focus-within */}
        <div className="hidden md:block absolute inset-x-0 bottom-0 bg-[#FFFFFF]/95 border-t border-[#E8DED2] px-3 py-2.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 aura-drawer-enter">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-medium tracking-[0.6px] uppercase text-[#4F4541]">
              Quick Add
            </span>
            <span className="text-[11px] text-[#817570]">{selectedColor}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {product.availableSizes.map((size) => {
              const stock = getVariantStock(product, selectedColor, size);
              const outOfStock = stock <= 0;
              return (
                <button
                  key={size}
                  type="button"
                  disabled={outOfStock}
                  onClick={(e) => handleQuickAdd(e, size)}
                  aria-label={`Quick add ${product.name} size ${size}`}
                  className={`min-w-[34px] h-[30px] px-1.5 text-[11px] font-medium rounded-[2px] border aura-transition-state ${
                    outOfStock
                      ? 'border-[#E8DED2] text-[#817570]/50 line-through cursor-not-allowed'
                      : 'border-[#E8DED2] text-[#292929] hover:bg-[#292929] hover:text-[#FFFFFF] hover:border-[#292929] cursor-pointer'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Metadata — clean, unboxed, consistent baseline */}
      <div className="pt-3 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="type-body-sm text-[#817570] truncate">{product.categoryLabel}</span>
          {/* Color swatches — full radius strictly for swatches */}
          <div className="flex items-center gap-1.5 shrink-0" aria-label="Available colours">
            {product.colors.map((color) => {
              const active = color.name === selectedColor;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  title={color.name}
                  aria-label={`Select ${color.name} for ${product.name}`}
                  aria-pressed={active}
                  className={`w-3.5 h-3.5 rounded-full border cursor-pointer aura-transition-state ${
                    active
                      ? 'ring-1 ring-[#292929] ring-offset-1 border-[#292929]/40'
                      : 'border-[#817570]/40 hover:border-[#292929]'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenProduct}
          className="text-left type-title-md text-[#292929] hover:text-[#745754] aura-transition-state cursor-pointer line-clamp-1"
        >
          {product.name}
        </button>

        {/* BDT Pricing with tabular-nums */}
        <div className="mt-1 flex items-baseline gap-2 tabular-nums">
          {product.salePrice ? (
            <>
              <span className="type-title-md text-[#292929] font-medium">
                {formatBDT(product.salePrice)}
              </span>
              <span className="type-body-sm text-[#817570] line-through">
                {formatBDT(product.price)}
              </span>
            </>
          ) : (
            <span className="type-title-md text-[#292929] font-medium">
              {formatBDT(product.price)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

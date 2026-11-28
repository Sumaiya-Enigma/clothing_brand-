import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Heart, Minus, Plus, Ruler, Star } from 'lucide-react';
import {
  PRODUCTS,
  STORE_CONFIG,
  SizeCode,
  formatBDT,
  getDiscountPercent,
  getVariantStock,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ProductCard } from '../components/ui/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

type AccordionKey = 'description' | 'fabric' | 'delivery';

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { navigate, addToBag, toggleWishlist, isWishlisted, setSizeGuideOpen } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0],
    [slug]
  );

  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState<SizeCode | null>(
    product.availableSizes.find((s) => getVariantStock(product, product.colors[0].name, s) > 0) ??
      product.availableSizes[0]
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState('');
  const [openAccordion, setOpenAccordion] = useState<AccordionKey | null>('description');

  useEffect(() => {
    const firstColor = product.colors[0].name;
    setSelectedColor(firstColor);
    const firstInStock =
      product.availableSizes.find((s) => getVariantStock(product, firstColor, s) > 0) ?? null;
    setSelectedSize(firstInStock);
    setActiveImageIdx(0);
    setQuantity(1);
    setSizeError('');
    setOpenAccordion('description');
  }, [product]);

  const wishlisted = isWishlisted(product.id);
  const discountPct = getDiscountPercent(product);
  const currentStock = selectedSize ? getVariantStock(product, selectedColor, selectedSize) : 0;

  const relatedProducts = useMemo(() => {
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  const handleAdd = (openDrawer: boolean) => {
    if (!selectedSize) {
      setSizeError('Please select a size before adding to your bag.');
      return;
    }
    if (currentStock <= 0) {
      setSizeError('This size is currently out of stock.');
      return;
    }
    setSizeError('');
    addToBag(product, selectedColor, selectedSize, quantity, openDrawer);
  };

  const activeImage = product.images[activeImageIdx] ?? product.images[0];

  return (
    <main className="bg-[#FFFFFF] pb-20 lg:pb-0">
      {/* Breadcrumb */}
      <div className="bg-[#F8F5F0] border-b border-[#E8DED2]">
        <div className="aura-container py-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 type-body-sm text-[#817570]">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="hover:text-[#292929] cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' }, { category: product.category })}
              className="hover:text-[#292929] cursor-pointer"
            >
              {product.categoryLabel}
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#292929]">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="aura-container py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Editorial Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {product.images.length > 1 && (
              <div className="flex sm:flex-col gap-3 shrink-0">
                {product.images.map((img, idx) => {
                  const active = idx === activeImageIdx;
                  return (
                    <button
                      key={`${img.src}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      aria-current={active}
                      className={`w-[72px] sm:w-[84px] aspect-[3/4] rounded-[2px] overflow-hidden border aura-transition-state cursor-pointer bg-[#EAE4DC] ${
                        active ? 'border-[#292929]' : 'border-[#E8DED2] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: img.objectPosition || '50% 20%' }}
                        className={`w-full h-full object-cover ${img.imageScaleClass || ''}`}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="relative flex-1 aspect-[3/4] rounded-[2px] overflow-hidden bg-[#EAE4DC]">
              <EditorialImage
                src={activeImage.src}
                alt={activeImage.alt}
                objectPosition={activeImage.objectPosition}
                imageScaleClass={activeImage.imageScaleClass}
                priority
                fallbackLabel={product.name}
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <Badge variant={product.badge === 'SALE' ? 'sale' : 'new'}>{product.badge}</Badge>
                </div>
              )}
            </div>
          </div>

          {/* Right: Contiguous Sticky Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-[96px] space-y-6">
            {/* Unboxed Metadata Kicker + Title + BDT Price */}
            <div className="pb-5 border-b border-[#E8DED2]">
              <p className="type-body-sm text-[#817570]">
                {product.categoryLabel}
                {product.comfortTags.map((tag) => (
                  <React.Fragment key={tag}>
                    {' '}
                    <span aria-hidden="true">·</span> {tag}
                  </React.Fragment>
                ))}
              </p>

              <h1 className="type-headline-lg text-[#292929] mt-2">{product.name}</h1>

              <div className="mt-3 flex items-baseline gap-3 tabular-nums">
                {product.salePrice ? (
                  <>
                    <span className="text-[22px] font-medium text-[#292929]">
                      {formatBDT(product.salePrice)}
                    </span>
                    <span className="type-body-lg text-[#817570] line-through">
                      {formatBDT(product.price)}
                    </span>
                    {discountPct && (
                      <span className="type-body-sm text-[#745754] font-medium">
                        Save {discountPct}%
                      </span>
                    )}
                  </>
                ) : (
                  <span className="text-[22px] font-medium text-[#292929]">
                    {formatBDT(product.price)}
                  </span>
                )}
              </div>

              <p className="type-body-sm text-[#817570] mt-1.5">
                VAT inclusive · Cash on Delivery available nationwide
              </p>
            </div>

            {/* Colour Selection */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="type-label-md text-[#292929]">
                  Colour: <span className="font-normal text-[#4F4541] normal-case tracking-normal">{selectedColor}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const active = color.name === selectedColor;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      title={color.name}
                      aria-label={`Select colour ${color.name}`}
                      aria-pressed={active}
                      className={`w-8 h-8 rounded-full border cursor-pointer aura-transition-state ${
                        active
                          ? 'ring-2 ring-[#292929] ring-offset-2 border-[#292929]/40'
                          : 'border-[#817570]/50 hover:border-[#292929]'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selection (Strictly Data-Driven per Product) */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="type-label-md text-[#292929]">Select Size</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 type-body-sm text-[#4F4541] hover:text-[#292929] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" strokeWidth={1.6} />
                  Size Guide
                </button>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                {product.availableSizes.map((size) => {
                  const stock = getVariantStock(product, selectedColor, size);
                  const outOfStock = stock <= 0;
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={outOfStock}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError('');
                        setQuantity(1);
                      }}
                      aria-pressed={active}
                      className={`h-[44px] rounded-[2px] border type-title-sm aura-transition-state ${
                        outOfStock
                          ? 'border-[#E8DED2] bg-[#F8F5F0] text-[#817570]/50 line-through cursor-not-allowed'
                          : active
                          ? 'bg-[#292929] text-[#FFFFFF] border-[#292929] cursor-pointer'
                          : 'bg-[#FFFFFF] text-[#292929] border-[#E8DED2] hover:border-[#292929] cursor-pointer'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {selectedSize && currentStock > 0 && currentStock <= 3 && (
                <p className="mt-2 type-body-sm text-[#745754] tabular-nums">
                  Low stock — only {currentStock} remaining in {selectedColor} ({selectedSize}).
                </p>
              )}
              {sizeError && <p className="mt-2 type-body-sm text-[#BA1A1A]">{sizeError}</p>}
              <p className="mt-2 type-body-sm text-[#817570]">{product.fitNote}</p>
            </div>

            {/* Quantity & Primary Purchase CTAs */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#E8DED2] rounded-[2px] h-[50px]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-[44px] h-full flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center type-title-md tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(Math.max(1, currentStock || 5), q + 1))
                    }
                    aria-label="Increase quantity"
                    className="w-[44px] h-full flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => handleAdd(true)}
                >
                  ADD TO BAG
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="secondary"
                  size="lg"
                  fullWidth
                  onClick={() => handleAdd(true)}
                >
                  BUY NOW
                </Button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  aria-pressed={wishlisted}
                  className="w-[50px] h-[50px] shrink-0 border border-[#E8DED2] hover:border-[#292929] rounded-[2px] flex items-center justify-center text-[#292929] aura-transition-state cursor-pointer"
                >
                  <Heart
                    className="w-5 h-5"
                    strokeWidth={1.6}
                    fill={wishlisted ? '#292929' : 'none'}
                  />
                </button>
              </div>
            </div>

            {/* Delivery & Exchange Summary Box */}
            <div className="p-4 bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px] space-y-1.5 type-body-sm text-[#4F4541]">
              <p>
                <strong className="font-medium text-[#292929]">Inside Dhaka:</strong>{' '}
                <span className="tabular-nums">{formatBDT(STORE_CONFIG.delivery.dhakaFee)}</span>{' '}
                (24–48h) · Complimentary on orders over{' '}
                <span className="tabular-nums">
                  {formatBDT(STORE_CONFIG.delivery.freeDhakaThreshold)}
                </span>
              </p>
              <p>
                <strong className="font-medium text-[#292929]">Outside Dhaka:</strong>{' '}
                <span className="tabular-nums">
                  {formatBDT(STORE_CONFIG.delivery.outsideDhakaFee)}
                </span>{' '}
                (3–5 business days)
              </p>
              <p>
                <strong className="font-medium text-[#292929]">Size Exchange:</strong> Free{' '}
                {STORE_CONFIG.delivery.exchangeDays}-day size exchange anywhere in Bangladesh.
              </p>
            </div>

            {/* Editorial Hairline Accordions */}
            <div className="border-t border-[#E8DED2] divide-y divide-[#E8DED2]">
              {(
                [
                  {
                    key: 'description',
                    title: 'Description',
                    content: <p className="type-body-md text-[#4F4541]">{product.description}</p>,
                  },
                  {
                    key: 'fabric',
                    title: 'Fabric & Care',
                    content: (
                      <ul className="space-y-1.5 type-body-md text-[#4F4541] list-disc pl-5">
                        {product.fabricAndCare.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    key: 'delivery',
                    title: 'Delivery & Returns',
                    content: (
                      <div className="space-y-2 type-body-md text-[#4F4541]">
                        <p>
                          Dispatched from our Dhaka studio. Inside Dhaka deliveries arrive within
                          24–48 hours ({formatBDT(STORE_CONFIG.delivery.dhakaFee)}, free above{' '}
                          {formatBDT(STORE_CONFIG.delivery.freeDhakaThreshold)}). Nationwide outside
                          Dhaka arrives in 3–5 business days ({formatBDT(STORE_CONFIG.delivery.outsideDhakaFee)}).
                        </p>
                        <p>
                          Need a different size? Request a complimentary{' '}
                          {STORE_CONFIG.delivery.exchangeDays}-day size exchange on unworn garments
                          with tags intact.
                        </p>
                      </div>
                    ),
                  },
                ] as const
              ).map((section) => {
                const expanded = openAccordion === section.key;
                return (
                  <div key={section.key}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(expanded ? null : section.key)}
                      aria-expanded={expanded}
                      className="w-full min-h-[52px] flex items-center justify-between py-3 text-left cursor-pointer"
                    >
                      <span className="type-label-lg text-[#292929]">{section.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#4F4541] aura-transition-state ${
                          expanded ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>
                    {expanded && <div className="pb-5">{section.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-[#F8F5F0] border-y border-[#E8DED2] py-12 lg:py-16">
        <div className="aura-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="type-label-md text-[#817570]">Verified Wearers</p>
              <h2 className="type-headline-md text-[#292929] mt-1">
                Customer Reviews ({product.reviews.length})
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-[#292929]">
              <Star className="w-4 h-4 fill-[#45352F] text-[#45352F]" />
              <span className="type-title-md tabular-nums">5.0</span>
              <span className="type-body-sm text-[#817570]">from verified buyers</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.map((review) => (
              <article
                key={review.id}
                className="p-6 bg-[#FFFFFF] border border-[#E8DED2] rounded-[2px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#45352F] text-[#45352F]" />
                    ))}
                  </div>
                  <span className="type-body-sm text-[#817570]">{review.date}</span>
                </div>
                <p className="type-body-md text-[#292929] mt-3">{review.comment}</p>
                <p className="type-body-sm text-[#817570] mt-4">
                  <strong className="font-medium text-[#292929]">{review.author}</strong> ·{' '}
                  {review.location} · Purchased Size {review.sizePurchased}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* You May Also Like */}
      <section className="bg-[#FFFFFF] py-14 lg:py-[72px]">
        <div className="aura-container">
          <div className="mb-8">
            <p className="type-label-md text-[#817570]">Complete the Look</p>
            <h2 className="type-headline-lg text-[#292929] mt-1">You May Also Like</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Compact Mobile Sticky Buy Bar (strictly <= 64px to stay well under 15% mobile sticky cap) */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-[#FFFFFF] border-t border-[#E8DED2] px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="type-body-sm text-[#292929] font-medium truncate">{product.name}</p>
          <p className="type-title-md text-[#292929] tabular-nums">
            {formatBDT(product.salePrice ?? product.price)}
          </p>
        </div>
        <Button variant="primary" size="md" onClick={() => handleAdd(true)}>
          ADD TO BAG
        </Button>
      </div>
    </main>
  );
};

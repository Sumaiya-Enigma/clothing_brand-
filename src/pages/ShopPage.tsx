import React, { useMemo, useState, useEffect } from 'react';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import {
  ALL_SIZES,
  CATEGORIES,
  COLLECTIONS,
  PRICE_BANDS,
  PRODUCTS,
  SizeCode,
  getEffectivePrice,
  getProductTotalStock,
} from '../data/catalog';
import { SortOption, useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ui/ProductCard';

export const ShopPage: React.FC = () => {
  const { filters, updateFilters, resetFilters, navigate } = useStore();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFilterOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Unique colors across catalog
  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of PRODUCTS) {
      for (const c of p.colors) {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      }
    }
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, []);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PRODUCTS.length };
    for (const cat of CATEGORIES) {
      counts[cat.slug] = PRODUCTS.filter((p) => p.category === cat.slug).length;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (filters.category !== 'all') {
      list = list.filter((p) => p.category === filters.category);
    }
    if (filters.collection !== 'all') {
      list = list.filter((p) => p.collections.includes(filters.collection as never));
    }
    if (filters.sizes.length > 0) {
      list = list.filter((p) =>
        filters.sizes.some((size) => p.availableSizes.includes(size))
      );
    }
    if (filters.color) {
      list = list.filter((p) => p.colors.some((c) => c.name === filters.color));
    }
    if (filters.priceBand) {
      const band = PRICE_BANDS.find((b) => b.id === filters.priceBand);
      if (band) {
        list = list.filter((p) => {
          const eff = getEffectivePrice(p);
          return eff >= band.min && eff <= band.max;
        });
      }
    }
    if (filters.inStockOnly) {
      list = list.filter((p) => getProductTotalStock(p) > 0);
    }

    if (filters.sort === 'price-asc') {
      list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (filters.sort === 'price-desc') {
      list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (filters.sort === 'newest') {
      list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    }

    return list;
  }, [filters]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.slug === filters.category);
  const activeCollectionMeta = COLLECTIONS.find((c) => c.slug === filters.collection);

  const pageTitle = activeCategoryMeta
    ? activeCategoryMeta.name
    : activeCollectionMeta
    ? activeCollectionMeta.name
    : filters.sort === 'newest'
    ? 'New Arrivals'
    : 'Shop All';

  const pageDescription = activeCategoryMeta
    ? activeCategoryMeta.description
    : activeCollectionMeta
    ? activeCollectionMeta.subtitle
    : 'Explore the complete AURA Studio wardrobe—breathable pure linens, tailored workday sets, and modern cotton-silk kurtis.';

  const activeFilterCount =
    (filters.category !== 'all' ? 1 : 0) +
    (filters.collection !== 'all' ? 1 : 0) +
    filters.sizes.length +
    (filters.color ? 1 : 0) +
    (filters.priceBand ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  const toggleSize = (size: SizeCode) => {
    const exists = filters.sizes.includes(size);
    const next = exists ? filters.sizes.filter((s) => s !== size) : [...filters.sizes, size];
    updateFilters({ sizes: next });
  };

  const renderFilterSections = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h2 className="type-label-md text-[#292929] mb-3">Category</h2>
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => updateFilters({ category: 'all' })}
              className={`w-full min-h-[36px] flex items-center justify-between py-1 type-body-md cursor-pointer aura-transition-state ${
                filters.category === 'all'
                  ? 'font-medium text-[#292929]'
                  : 'text-[#4F4541] hover:text-[#292929]'
              }`}
            >
              <span>All Garments</span>
              <span className="type-body-sm text-[#817570] tabular-nums">{categoryCounts.all}</span>
            </button>
          </li>
          {CATEGORIES.map((cat) => (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => updateFilters({ category: cat.slug })}
                className={`w-full min-h-[36px] flex items-center justify-between py-1 type-body-md cursor-pointer aura-transition-state ${
                  filters.category === cat.slug
                    ? 'font-medium text-[#292929]'
                    : 'text-[#4F4541] hover:text-[#292929]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="type-body-sm text-[#817570] tabular-nums">
                  {categoryCounts[cat.slug] ?? 0}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Collections */}
      <div className="pt-6 border-t border-[#E8DED2]">
        <h2 className="type-label-md text-[#292929] mb-3">Collection</h2>
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => updateFilters({ collection: 'all' })}
              className={`w-full min-h-[34px] text-left py-1 type-body-md cursor-pointer aura-transition-state ${
                filters.collection === 'all'
                  ? 'font-medium text-[#292929]'
                  : 'text-[#4F4541] hover:text-[#292929]'
              }`}
            >
              All Edits
            </button>
          </li>
          {COLLECTIONS.slice(0, 5).map((col) => (
            <li key={col.slug}>
              <button
                type="button"
                onClick={() => updateFilters({ collection: col.slug })}
                className={`w-full min-h-[34px] text-left py-1 type-body-md cursor-pointer aura-transition-state ${
                  filters.collection === col.slug
                    ? 'font-medium text-[#292929]'
                    : 'text-[#4F4541] hover:text-[#292929]'
                }`}
              >
                {col.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Size Filter (XS–XXL) */}
      <div className="pt-6 border-t border-[#E8DED2]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="type-label-md text-[#292929]">Size</h2>
          {filters.sizes.length > 0 && (
            <button
              type="button"
              onClick={() => updateFilters({ sizes: [] })}
              className="type-body-sm text-[#817570] hover:text-[#292929] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {ALL_SIZES.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                aria-pressed={active}
                className={`h-[40px] rounded-[2px] border type-body-sm font-medium aura-transition-state cursor-pointer ${
                  active
                    ? 'bg-[#292929] text-[#FFFFFF] border-[#292929]'
                    : 'bg-[#FFFFFF] text-[#292929] border-[#E8DED2] hover:border-[#292929]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colour Swatches */}
      <div className="pt-6 border-t border-[#E8DED2]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="type-label-md text-[#292929]">Colour</h2>
          {filters.color && (
            <button
              type="button"
              onClick={() => updateFilters({ color: null })}
              className="type-body-sm text-[#817570] hover:text-[#292929] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          {allColors.map((color) => {
            const active = filters.color === color.name;
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => updateFilters({ color: active ? null : color.name })}
                title={color.name}
                aria-label={`Filter by colour ${color.name}`}
                aria-pressed={active}
                className="flex flex-col items-center gap-1 cursor-pointer group"
              >
                <span
                  className={`w-7 h-7 rounded-full border block aura-transition-state ${
                    active
                      ? 'ring-2 ring-[#292929] ring-offset-2 border-[#292929]/40'
                      : 'border-[#817570]/50 group-hover:border-[#292929]'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              </button>
            );
          })}
        </div>
        {filters.color && (
          <p className="mt-2 type-body-sm text-[#4F4541]">Selected: {filters.color}</p>
        )}
      </div>

      {/* Price Bands */}
      <div className="pt-6 border-t border-[#E8DED2]">
        <h2 className="type-label-md text-[#292929] mb-3">Price (BDT)</h2>
        <div className="space-y-1.5">
          {PRICE_BANDS.map((band) => {
            const active = filters.priceBand === band.id;
            return (
              <button
                key={band.id}
                type="button"
                onClick={() => updateFilters({ priceBand: active ? null : band.id })}
                className={`w-full min-h-[36px] text-left py-1 type-body-md tabular-nums flex items-center justify-between cursor-pointer aura-transition-state ${
                  active ? 'font-medium text-[#292929]' : 'text-[#4F4541] hover:text-[#292929]'
                }`}
              >
                <span>{band.label}</span>
                {active && <span className="text-[11px] uppercase tracking-wider">Active</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* In-stock Toggle */}
      <div className="pt-6 border-t border-[#E8DED2]">
        <label className="flex items-center gap-3 min-h-[40px] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => updateFilters({ inStockOnly: e.target.checked })}
            className="w-4 h-4 accent-[#292929] rounded-[2px] cursor-pointer"
          />
          <span className="type-body-md text-[#292929]">In-stock items only</span>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <div className="pt-4">
          <Button variant="secondary" size="sm" fullWidth onClick={resetFilters}>
            CLEAR ALL FILTERS
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <main className="bg-[#FFFFFF] min-h-[70vh]">
      {/* Breadcrumb & Collection Header */}
      <section className="bg-[#F8F5F0] border-b border-[#E8DED2]">
        <div className="aura-container py-8 lg:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 type-body-sm text-[#817570] mb-4">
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
              onClick={() => navigate({ page: 'shop' }, {})}
              className="hover:text-[#292929] cursor-pointer"
            >
              Shop
            </button>
            {(activeCategoryMeta || activeCollectionMeta) && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-[#292929]">{pageTitle}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="type-display-md text-[#292929]">{pageTitle}</h1>
              <p className="type-body-md text-[#4F4541] mt-2 max-w-[54ch]">{pageDescription}</p>
            </div>
            <p className="type-body-sm text-[#817570] tabular-nums shrink-0">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'garment' : 'garments'}
            </p>
          </div>
        </div>
      </section>

      {/* Toolbar + Main Catalog Grid */}
      <section className="aura-container py-8 lg:py-12">
        {/* Control Bar */}
        <div className="pb-6 mb-8 border-b border-[#E8DED2] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden min-h-[44px] px-4 inline-flex items-center gap-2 border border-[#E8DED2] rounded-[2px] type-label-md text-[#292929] hover:border-[#292929] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={1.6} />
              FILTERS {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
            </button>

            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 type-body-sm text-[#4F4541]">
                <span>Active filters:</span>
                {filters.category !== 'all' && <span>{activeCategoryMeta?.name}</span>}
                {filters.collection !== 'all' && <span>· {activeCollectionMeta?.name}</span>}
                {filters.sizes.length > 0 && <span>· Size {filters.sizes.join(', ')}</span>}
                {filters.color && <span>· {filters.color}</span>}
                {filters.priceBand && (
                  <span>· {PRICE_BANDS.find((b) => b.id === filters.priceBand)?.label}</span>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-1 underline underline-offset-4 text-[#292929] hover:text-[#745754] cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <label htmlFor="shop-sort" className="type-label-md text-[#817570] whitespace-nowrap">
              Sort by
            </label>
            <select
              id="shop-sort"
              value={filters.sort}
              onChange={(e) => updateFilters({ sort: e.target.value as SortOption })}
              className="min-h-[44px] bg-[#FFFFFF] border border-[#E8DED2] rounded-[2px] px-3 py-2 type-body-md text-[#292929] focus:border-[#292929] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-[96px]">{renderFilterSections()}</div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="py-16 px-6 text-center bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px]">
                <h2 className="type-headline-sm text-[#292929]">No garments match these filters</h2>
                <p className="type-body-md text-[#4F4541] mt-2">
                  Adjust your selected size, colour, or price range to explore the rest of our edit.
                </p>
                <div className="mt-6">
                  <Button variant="primary" onClick={resetFilters}>
                    RESET FILTERS
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter collection"
        >
          <div
            className="fixed inset-0 bg-[#292929]/35"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 w-[86vw] max-w-[360px] h-full bg-[#FFFFFF] border-r border-[#E8DED2] flex flex-col aura-drawer-enter">
            <div className="h-[60px] px-5 flex items-center justify-between border-b border-[#E8DED2]">
              <span className="type-headline-sm text-[#292929]">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="w-[44px] h-[44px] -mr-2 flex items-center justify-center text-[#292929] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{renderFilterSections()}</div>
            <div className="p-4 border-t border-[#E8DED2] bg-[#F8F5F0]">
              <Button variant="primary" fullWidth onClick={() => setMobileFilterOpen(false)}>
                SHOW {filteredProducts.length} RESULTS
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

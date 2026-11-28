import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import {
  CategorySlug,
  CollectionSlug,
  PriceBandId,
  Product,
  PRODUCTS,
  SizeCode,
  STORE_CONFIG,
  getEffectivePrice,
} from '../data/catalog';

export type RouteView =
  | { page: 'home' }
  | { page: 'shop' }
  | { page: 'product'; slug: string }
  | { page: 'wishlist' }
  | { page: 'story' }
  | { page: 'delivery' }
  | { page: 'size-guide' }
  | { page: 'contact' };

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface ShopFilters {
  category: CategorySlug | 'all';
  collection: CollectionSlug | 'all';
  sizes: SizeCode[];
  color: string | null;
  priceBand: PriceBandId | null;
  inStockOnly: boolean;
  sort: SortOption;
}

export interface BagItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  colorName: string;
  size: SizeCode;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
  imageSrc: string;
  imageObjectPosition?: string;
}

export interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  route: RouteView;
  filters: ShopFilters;
  bag: BagItem[];
  wishlist: string[];
  bagOpen: boolean;
  searchOpen: boolean;
  sizeGuideOpen: boolean;
  occasionOpen: boolean;
  toast: ToastMessage | null;
  bagCount: number;
  bagSubtotal: number;
  freeDhakaRemaining: number;
  navigate: (next: RouteView, nextFilters?: Partial<ShopFilters>) => void;
  updateFilters: (patch: Partial<ShopFilters>) => void;
  resetFilters: () => void;
  addToBag: (product: Product, colorName: string, size: SizeCode, quantity?: number, openDrawer?: boolean) => void;
  updateBagQty: (key: string, delta: number) => void;
  removeBagItem: (key: string) => void;
  clearBag: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  setBagOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setSizeGuideOpen: (open: boolean) => void;
  setOccasionOpen: (open: boolean) => void;
  showToast: (text: string) => void;
}

const DEFAULT_FILTERS: ShopFilters = {
  category: 'all',
  collection: 'all',
  sizes: [],
  color: null,
  priceBand: null,
  inStockOnly: false,
  sort: 'featured',
};

const BAG_STORAGE_KEY = 'aura_studio_bag_v1';
const WISHLIST_STORAGE_KEY = 'aura_studio_wishlist_v1';

function parseUrlState(): { route: RouteView; filters: ShopFilters } {
  if (typeof window === 'undefined') {
    return { route: { page: 'home' }, filters: DEFAULT_FILTERS };
  }
  const params = new URLSearchParams(window.location.search);
  const page = params.get('page');
  const slug = params.get('slug');

  const category = (params.get('category') as CategorySlug | null) || 'all';
  const collection = (params.get('collection') as CollectionSlug | null) || 'all';
  const sizesRaw = params.get('sizes');
  const sizes = sizesRaw ? (sizesRaw.split(',').filter(Boolean) as SizeCode[]) : [];
  const color = params.get('color') || null;
  const priceBand = (params.get('price') as PriceBandId | null) || null;
  const inStockOnly = params.get('inStock') === '1';
  const sort = (params.get('sort') as SortOption | null) || 'featured';

  const filters: ShopFilters = {
    category,
    collection,
    sizes,
    color,
    priceBand,
    inStockOnly,
    sort,
  };

  if (page === 'product' && slug && PRODUCTS.some((p) => p.slug === slug)) {
    return { route: { page: 'product', slug }, filters };
  }
  if (page === 'shop') return { route: { page: 'shop' }, filters };
  if (page === 'wishlist') return { route: { page: 'wishlist' }, filters };
  if (page === 'story') return { route: { page: 'story' }, filters };
  if (page === 'delivery') return { route: { page: 'delivery' }, filters };
  if (page === 'size-guide') return { route: { page: 'size-guide' }, filters };
  if (page === 'contact') return { route: { page: 'contact' }, filters };

  return { route: { page: 'home' }, filters };
}

function syncUrlState(route: RouteView, filters: ShopFilters) {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams();
  if (route.page !== 'home') {
    params.set('page', route.page);
  }
  if (route.page === 'product') {
    params.set('slug', route.slug);
  }
  if (route.page === 'shop') {
    if (filters.category !== 'all') params.set('category', filters.category);
    if (filters.collection !== 'all') params.set('collection', filters.collection);
    if (filters.sizes.length > 0) params.set('sizes', filters.sizes.join(','));
    if (filters.color) params.set('color', filters.color);
    if (filters.priceBand) params.set('price', filters.priceBand);
    if (filters.inStockOnly) params.set('inStock', '1');
    if (filters.sort !== 'featured') params.set('sort', filters.sort);
  }
  const query = params.toString();
  const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState(null, '', nextUrl);
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => parseUrlState(), []);
  const [route, setRoute] = useState<RouteView>(initial.route);
  const [filters, setFilters] = useState<ShopFilters>(initial.filters);

  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['prod-2'];
    } catch {
      return [];
    }
  });

  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [occasionOpen, setOccasionOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors in sandboxed iframes
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    syncUrlState(route, filters);
  }, [route, filters]);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 2800);
  }, []);

  const navigate = useCallback((next: RouteView, nextFilters?: Partial<ShopFilters>) => {
    if (nextFilters) {
      setFilters({ ...DEFAULT_FILTERS, ...nextFilters });
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateFilters = useCallback((patch: Partial<ShopFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const addToBag = useCallback(
    (product: Product, colorName: string, size: SizeCode, quantity = 1, openDrawer = true) => {
      const unitPrice = getEffectivePrice(product);
      const key = `${product.id}__${colorName}__${size}`;
      const primaryImage = product.images[0];
      setBag((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            colorName,
            size,
            unitPrice,
            originalPrice: product.price,
            quantity,
            imageSrc: primaryImage.src,
            imageObjectPosition: primaryImage.objectPosition,
          },
        ];
      });
      if (openDrawer) {
        setBagOpen(true);
      } else {
        showToast(`Added ${product.name} (${size}) to bag`);
      }
    },
    [showToast]
  );

  const updateBagQty = useCallback((key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeBagItem = useCallback((key: string) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setBag([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const product = PRODUCTS.find((p) => p.id === productId);
        if (exists) {
          if (product) showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved ${product.name} to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);
  const bagSubtotal = useMemo(
    () => bag.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [bag]
  );
  const freeDhakaRemaining = Math.max(0, STORE_CONFIG.delivery.freeDhakaThreshold - bagSubtotal);

  const value: StoreContextValue = {
    route,
    filters,
    bag,
    wishlist,
    bagOpen,
    searchOpen,
    sizeGuideOpen,
    occasionOpen,
    toast,
    bagCount,
    bagSubtotal,
    freeDhakaRemaining,
    navigate,
    updateFilters,
    resetFilters,
    addToBag,
    updateBagQty,
    removeBagItem,
    clearBag,
    toggleWishlist,
    isWishlisted,
    setBagOpen,
    setSearchOpen,
    setSizeGuideOpen,
    setOccasionOpen,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export type CategorySlug =
  | 'dresses'
  | 'co-ord-sets'
  | 'shirts-tops'
  | 'kurtis-tunics'
  | 'trousers';

export type CollectionSlug =
  | 'everyday-edit'
  | 'workday-edit'
  | 'kurti-fusion'
  | 'campus-casual'
  | 'eid-festive'
  | 'soft-layers'
  | 'summer-cotton';

export type SizeCode = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type ProductBadge = 'NEW' | 'SALE';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  sku: string;
  colorName: string;
  size: SizeCode;
  stock: number;
}

export interface ProductImage {
  src: string;
  alt: string;
  objectPosition?: string;
  imageScaleClass?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  sizePurchased: SizeCode;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  collections: CollectionSlug[];
  price: number;
  salePrice?: number;
  badge?: ProductBadge;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isEditorsPick?: boolean;
  comfortTags: string[];
  description: string;
  fabricAndCare: string[];
  fitNote: string;
  colors: ProductColor[];
  availableSizes: SizeCode[];
  variants: ProductVariant[];
  images: ProductImage[];
  reviews: ProductReview[];
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface CollectionMeta {
  slug: CollectionSlug;
  name: string;
  subtitle: string;
  editorialImage: string;
  objectPosition?: string;
}

export interface StoreConfig {
  brandName: string;
  slogan: string;
  currencySymbol: string;
  delivery: {
    dhakaFee: number;
    outsideDhakaFee: number;
    freeDhakaThreshold: number;
    dhakaEta: string;
    outsideDhakaEta: string;
    exchangeDays: number;
  };
  contact: {
    email: string;
    phone: string;
    studioAddress: string;
    hours: string;
  };
}

export const STORE_CONFIG: StoreConfig = {
  brandName: 'AURA Studio',
  slogan: 'Effortless Style. Everyday Confidence.',
  currencySymbol: '৳',
  delivery: {
    dhakaFee: 80,
    outsideDhakaFee: 130,
    freeDhakaThreshold: 3500,
    dhakaEta: '24–48 hours inside Dhaka',
    outsideDhakaEta: '3–5 business days outside Dhaka',
    exchangeDays: 7,
  },
  contact: {
    email: 'care@aurastudio.com.bd',
    phone: '+880 1711-000482',
    studioAddress: 'House 24, Road 11, Banani, Dhaka 1213, Bangladesh',
    hours: 'Saturday – Thursday, 10:00 AM – 8:00 PM BST',
  },
};

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_aura_campaign_1795852353092.jpg',
  alt: 'AURA Studio campaign portrait of a woman in an ivory belted linen day dress walking through a sunlit travertine courtyard',
};

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'dresses',
    name: 'Dresses',
    description: 'Fluid linen and cotton-blend silhouettes shaped for warm days and unhurried evenings.',
  },
  {
    slug: 'co-ord-sets',
    name: 'Co-ord Sets',
    description: 'Tailored two-piece dressing built for client meetings, presentations, and effortless polish.',
  },
  {
    slug: 'shirts-tops',
    name: 'Shirts & Tops',
    description: 'Crisp poplins and airy washed linens designed to anchor every workday and campus rotation.',
  },
  {
    slug: 'kurtis-tunics',
    name: 'Kurtis & Tunics',
    description: 'Contemporary cotton-silk fusion pieces with quiet pintuck tailoring and breathable drape.',
  },
  {
    slug: 'trousers',
    name: 'Trousers',
    description: 'High-waisted wide-leg tailoring engineered for movement and all-day comfort.',
  },
];

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: 'workday-edit',
    name: 'Workday Edit',
    subtitle: 'Sharp waistcoats, crisp poplin wraps, and breathable tailoring from desk to dinner.',
    editorialImage: '/src/assets/images/prod_tailored_waistcoat_1795852357202.jpg',
    objectPosition: '50% 15%',
  },
  {
    slug: 'kurti-fusion',
    name: 'Kurti & Fusion',
    subtitle: 'Modern cotton-silk silhouettes refined with architectural collars and tonal pintucks.',
    editorialImage: '/src/assets/images/prod_cotton_silk_kurti_1795852360729.jpg',
    objectPosition: '50% 18%',
  },
  {
    slug: 'everyday-edit',
    name: 'Everyday Edit',
    subtitle: 'Washed pure linen shirts and relaxed day dresses tailored for Dhaka daylight.',
    editorialImage: '/src/assets/images/prod_relaxed_linen_shirt_1795852354553.jpg',
    objectPosition: '50% 16%',
  },
  {
    slug: 'campus-casual',
    name: 'Campus Casual',
    subtitle: 'Lightweight breathable layers that stay composed through long lecture days.',
    editorialImage: '/src/assets/images/prod_poplin_wrap_top_1795852365425.jpg',
    objectPosition: '50% 15%',
  },
  {
    slug: 'eid-festive',
    name: 'Eid & Festive',
    subtitle: 'Understated luster in dusty rose, champagne sand, and warm ivory.',
    editorialImage: '/src/assets/images/prod_pleated_midi_dress_1795852355286.jpg',
    objectPosition: '50% 15%',
  },
  {
    slug: 'soft-layers',
    name: 'Soft Layers',
    subtitle: 'Light overshirts and tonal staples for air-conditioned studios and breezy evenings.',
    editorialImage: '/src/assets/images/prod_relaxed_linen_shirt_1795852354553.jpg',
    objectPosition: '50% 24%',
  },
  {
    slug: 'summer-cotton',
    name: 'Summer Cotton',
    subtitle: 'Natural fibers selected specifically for Bangladesh humidity and year-round ease.',
    editorialImage: '/src/assets/images/hero_aura_campaign_1795852353092.jpg',
    objectPosition: '66% 24%',
  },
];

export const ALL_SIZES: SizeCode[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const PRICE_BANDS = [
  { id: 'under-2500', label: 'Under ৳2,500', min: 0, max: 2499 },
  { id: '2500-4500', label: '৳2,500 – ৳4,500', min: 2500, max: 4500 },
  { id: 'over-4500', label: '৳4,500+', min: 4501, max: Number.POSITIVE_INFINITY },
] as const;

export type PriceBandId = (typeof PRICE_BANDS)[number]['id'];

export const SIZE_GUIDE_INCHES: Array<{
  size: SizeCode;
  bust: string;
  waist: string;
  hip: string;
  lengthNote: string;
}> = [
  { size: 'XS', bust: '32–33', waist: '25–26', hip: '35–36', lengthNote: 'UK 6' },
  { size: 'S', bust: '34–35', waist: '27–28', hip: '37–38', lengthNote: 'UK 8' },
  { size: 'M', bust: '36–37', waist: '29–30', hip: '39–40', lengthNote: 'UK 10' },
  { size: 'L', bust: '38–40', waist: '31–33', hip: '41–43', lengthNote: 'UK 12–14' },
  { size: 'XL', bust: '41–43', waist: '34–36', hip: '44–46', lengthNote: 'UK 16' },
  { size: 'XXL', bust: '44–46', waist: '37–39', hip: '47–49', lengthNote: 'UK 18 (Select styles)' },
];

export const OCCASION_EDITS = [
  {
    id: 'campus',
    title: 'University & Campus',
    subtitle: 'Airy natural fabrics that stay crisp from morning lectures to afternoon studio sessions.',
    recommendedSlugs: ['relaxed-linen-shirt', 'everyday-ivory-overshirt', 'wide-leg-tailored-trousers'],
  },
  {
    id: 'office',
    title: 'Office & Client Meetings',
    subtitle: 'Architectural tailoring with breathable drape designed for long Dhaka workdays.',
    recommendedSlugs: ['tailored-waistcoat-co-ord', 'structured-poplin-wrap-top', 'wide-leg-tailored-trousers'],
  },
  {
    id: 'brunch',
    title: 'Weekend Brunch & Evenings',
    subtitle: 'Softly pleated midi dresses and cotton-silk fusion pieces in warm neutral palettes.',
    recommendedSlugs: ['pleated-waist-tie-midi-dress', 'cotton-silk-kurti-tunic', 'belted-linen-day-dress'],
  },
] as const;

function buildVariants(
  skuPrefix: string,
  colors: ProductColor[],
  sizes: SizeCode[],
  stockMap: Partial<Record<SizeCode, number>>
): ProductVariant[] {
  const variants: ProductVariant[] = [];
  for (const color of colors) {
    const colorCode = color.name.slice(0, 3).toUpperCase();
    for (const size of sizes) {
      variants.push({
        sku: `${skuPrefix}-${colorCode}-${size}`,
        colorName: color.name,
        size,
        stock: stockMap[size] ?? 6,
      });
    }
  }
  return variants;
}

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'relaxed-linen-shirt',
    name: 'Relaxed Linen Shirt',
    category: 'shirts-tops',
    categoryLabel: 'Shirts & Tops',
    collections: ['everyday-edit', 'campus-casual', 'summer-cotton'],
    price: 2650,
    badge: 'NEW',
    isNewArrival: true,
    isBestSeller: true,
    isEditorsPick: true,
    comfortTags: ['Breathable', 'Summer-safe'],
    description:
      'Cut from pre-washed 100% flax linen in a softly dropped shoulder silhouette. Finished with natural mother-of-pearl buttons, a clean curved hem, and cuff tabs that roll neatly for warm Dhaka afternoons.',
    fabricAndCare: [
      '100% European-flax breathable linen (165 GSM)',
      'Pre-washed for immediate softness and minimal shrinkage',
      'Cold gentle machine wash with mild detergent; steam lightly while damp',
    ],
    fitNote: 'Relaxed drape. Take your usual size for an effortless tuck, or size down for a closer shoulder line.',
    colors: [
      { name: 'Warm Ivory', hex: '#F3EEE5' },
      { name: 'Soft Beige', hex: '#DDD0BF' },
      { name: 'Dusty Rose', hex: '#D8B4B0' },
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    variants: buildVariants(
      'AUR-RLS',
      [
        { name: 'Warm Ivory', hex: '#F3EEE5' },
        { name: 'Soft Beige', hex: '#DDD0BF' },
        { name: 'Dusty Rose', hex: '#D8B4B0' },
      ],
      ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      { XS: 5, S: 12, M: 14, L: 9, XL: 6, XXL: 4 }
    ),
    images: [
      {
        src: '/src/assets/images/prod_relaxed_linen_shirt_1795852354553.jpg',
        alt: 'Relaxed Linen Shirt in Warm Ivory styled with sand-beige tailored trousers',
        objectPosition: '50% 12%',
      },
      {
        src: '/src/assets/images/prod_relaxed_linen_shirt_1795852354553.jpg',
        alt: 'Close view of Relaxed Linen Shirt collar and rolled sleeve cuffs',
        objectPosition: '50% 24%',
        imageScaleClass: 'scale-125',
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Nusrat Jahan',
        location: 'Dhanmondi, Dhaka',
        rating: 5,
        sizePurchased: 'M',
        date: '14 Oct 2026',
        comment: 'Wore this through a full university day in humid weather and it stayed remarkably airy. The ivory shade is opaque enough without heavy layering.',
        verified: true,
      },
      {
        id: 'rev-2',
        author: 'Tasnim Rahman',
        location: 'Gulshan, Dhaka',
        rating: 5,
        sizePurchased: 'S',
        date: '02 Nov 2026',
        comment: 'The tailoring around the cuffs and collar feels genuinely elevated. Pairs cleanly with both trousers and jeans.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-2',
    slug: 'pleated-waist-tie-midi-dress',
    name: 'Pleated Waist-Tie Midi Dress',
    category: 'dresses',
    categoryLabel: 'Dresses',
    collections: ['eid-festive', 'everyday-edit', 'workday-edit'],
    price: 4250,
    badge: 'NEW',
    isNewArrival: true,
    isBestSeller: true,
    isEditorsPick: true,
    comfortTags: ['Breathable', 'No-iron'],
    description:
      'An architectural day-to-evening midi dress featuring a structured bodice, three-quarter sleeves, and fluid knife pleats that move effortlessly. Completed with a detachable self-fabric waist tie and concealed side zip.',
    fabricAndCare: [
      '70% combed cotton, 30% linen-viscose blend with breathable cotton voile lining',
      'Heat-set permanent knife pleats for easy low-iron care',
      'Hand wash cold or dry clean; hang dry on padded hanger',
    ],
    fitNote: 'True to size with adjustable waist definition via the matching belt.',
    colors: [
      { name: 'Champagne Sand', hex: '#DFD0BA' },
      { name: 'Deep Brown', hex: '#45352F' },
      { name: 'Warm Ivory', hex: '#F3EEE5' },
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: buildVariants(
      'AUR-PMD',
      [
        { name: 'Champagne Sand', hex: '#DFD0BA' },
        { name: 'Deep Brown', hex: '#45352F' },
        { name: 'Warm Ivory', hex: '#F3EEE5' },
      ],
      ['XS', 'S', 'M', 'L', 'XL'],
      { XS: 4, S: 8, M: 10, L: 7, XL: 2 }
    ),
    images: [
      {
        src: '/src/assets/images/prod_pleated_midi_dress_1795852355286.jpg',
        alt: 'Pleated Waist-Tie Midi Dress in Champagne Sand',
        objectPosition: '50% 10%',
      },
      {
        src: '/src/assets/images/prod_pleated_midi_dress_1795852355286.jpg',
        alt: 'Pleated skirt drape detail of the Pleated Waist-Tie Midi Dress',
        objectPosition: '50% 58%',
        imageScaleClass: 'scale-125',
      },
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'Farzana Ahmed',
        location: 'Banani, Dhaka',
        rating: 5,
        sizePurchased: 'S',
        date: '19 Oct 2026',
        comment: 'Wore this to a client dinner and an afternoon bridal brunch—the pleats hold their line beautifully without feeling stiff.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-3',
    slug: 'tailored-waistcoat-co-ord',
    name: 'Tailored Waistcoat Co-ord',
    category: 'co-ord-sets',
    categoryLabel: 'Co-ord Sets',
    collections: ['workday-edit', 'soft-layers'],
    price: 4890,
    badge: 'NEW',
    isNewArrival: true,
    isEditorsPick: true,
    comfortTags: ['Breathable', 'No-iron'],
    description:
      'A sharp two-piece set pairing our single-breasted sleeveless waistcoat with matching high-waisted wide-leg trousers. Cut in a matte espresso linen-viscose suiting cloth that stays structured without trapping heat.',
    fabricAndCare: [
      '55% natural linen, 45% breathable Lenzing viscose suiting',
      'Full tonal lining inside the waistcoat; horn-effect matte buttons',
      'Dry clean recommended or cold delicate wash; steam vertically',
    ],
    fitNote: 'Tailored fit through the torso with a relaxed, elongating trouser leg. Inseam 30.5 inches.',
    colors: [
      { name: 'Deep Brown', hex: '#45352F' },
      { name: 'Charcoal', hex: '#292929' },
      { name: 'Soft Beige', hex: '#DDD0BF' },
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: buildVariants(
      'AUR-TWC',
      [
        { name: 'Deep Brown', hex: '#45352F' },
        { name: 'Charcoal', hex: '#292929' },
        { name: 'Soft Beige', hex: '#DDD0BF' },
      ],
      ['XS', 'S', 'M', 'L', 'XL'],
      { XS: 3, S: 7, M: 9, L: 5, XL: 0 }
    ),
    images: [
      {
        src: '/src/assets/images/prod_tailored_waistcoat_1795852357202.jpg',
        alt: 'Tailored Waistcoat Co-ord in Deep Brown suiting',
        objectPosition: '50% 10%',
      },
      {
        src: '/src/assets/images/prod_tailored_waistcoat_1795852357202.jpg',
        alt: 'Tailored bodice and horn button detail of Waistcoat Co-ord',
        objectPosition: '50% 24%',
        imageScaleClass: 'scale-125',
      },
    ],
    reviews: [
      {
        id: 'rev-4',
        author: 'Maliha Chowdhury',
        location: 'Chattogram',
        rating: 5,
        sizePurchased: 'M',
        date: '06 Nov 2026',
        comment: 'Finally a structured workday co-ord made for our climate. The deep espresso tone looks far more expensive than its price.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-4',
    slug: 'cotton-silk-kurti-tunic',
    name: 'Cotton-Silk Kurti Tunic',
    category: 'kurtis-tunics',
    categoryLabel: 'Kurtis & Tunics',
    collections: ['kurti-fusion', 'eid-festive', 'workday-edit'],
    price: 2950,
    badge: 'NEW',
    isNewArrival: true,
    isBestSeller: true,
    comfortTags: ['Breathable', 'Summer-safe'],
    description:
      'Contemporary Dhaka minimalism expressed through a straight-cut dusty rose kurti tunic. Tailored with a clean mandarin collar, concealed front placket, and fine vertical pintuck pleats that elongate the silhouette.',
    fabricAndCare: [
      '75% handloom-inspired combed cotton, 25% mulberry silk blend',
      'Delicate natural sheen with cool, breathable skin feel',
      'Cold hand wash separately; iron on low reverse side',
    ],
    fitNote: 'Straight tailored cut with 6-inch side slits for comfortable movement.',
    colors: [
      { name: 'Dusty Rose', hex: '#D8B4B0' },
      { name: 'Warm Ivory', hex: '#F3EEE5' },
      { name: 'Deep Brown', hex: '#45352F' },
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    variants: buildVariants(
      'AUR-CSK',
      [
        { name: 'Dusty Rose', hex: '#D8B4B0' },
        { name: 'Warm Ivory', hex: '#F3EEE5' },
        { name: 'Deep Brown', hex: '#45352F' },
      ],
      ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      { XS: 6, S: 11, M: 13, L: 8, XL: 5, XXL: 3 }
    ),
    images: [
      {
        src: '/src/assets/images/prod_cotton_silk_kurti_1795852360729.jpg',
        alt: 'Cotton-Silk Kurti Tunic in Dusty Rose paired with ivory trousers',
        objectPosition: '50% 12%',
      },
      {
        src: '/src/assets/images/prod_cotton_silk_kurti_1795852360729.jpg',
        alt: 'Pintuck and mandarin collar detail of Cotton-Silk Kurti Tunic',
        objectPosition: '50% 26%',
        imageScaleClass: 'scale-125',
      },
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'Sadia Afrin',
        location: 'Sylhet',
        rating: 5,
        sizePurchased: 'L',
        date: '11 Nov 2026',
        comment: 'The dusty rose shade is calm and refined—not overly bright—and the pintucks sit completely flat after washing.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-5',
    slug: 'structured-poplin-wrap-top',
    name: 'Structured Poplin Wrap Top',
    category: 'shirts-tops',
    categoryLabel: 'Shirts & Tops',
    collections: ['workday-edit', 'campus-casual', 'summer-cotton'],
    price: 2150,
    isBestSeller: true,
    isEditorsPick: true,
    comfortTags: ['Breathable', 'Summer-safe'],
    description:
      'Crisp organic cotton poplin shaped into an architectural wrap silhouette with sculpted lapels, softly gathered sleeves, and a long tonal sash that secures neatly at the waist.',
    fabricAndCare: [
      '100% high-density long-staple cotton poplin (130 GSM)',
      'Internal anchor button keeps the wrap secure throughout the day',
      'Machine wash cold gentle; crisp press on medium steam',
    ],
    fitNote: 'Adjustable wrap waist fits smoothly across body shapes. Take your regular size.',
    colors: [
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Warm Ivory', hex: '#F3EEE5' },
      { name: 'Charcoal', hex: '#292929' },
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: buildVariants(
      'AUR-SPW',
      [
        { name: 'Pure White', hex: '#FFFFFF' },
        { name: 'Warm Ivory', hex: '#F3EEE5' },
        { name: 'Charcoal', hex: '#292929' },
      ],
      ['XS', 'S', 'M', 'L', 'XL'],
      { XS: 7, S: 14, M: 11, L: 8, XL: 4 }
    ),
    images: [
      {
        src: '/src/assets/images/prod_poplin_wrap_top_1795852365425.jpg',
        alt: 'Structured Poplin Wrap Top in Pure White styled with charcoal trousers',
        objectPosition: '50% 10%',
      },
      {
        src: '/src/assets/images/prod_poplin_wrap_top_1795852365425.jpg',
        alt: 'Architectural collar and waist sash detail of Structured Poplin Wrap Top',
        objectPosition: '50% 25%',
        imageScaleClass: 'scale-130',
      },
    ],
    reviews: [
      {
        id: 'rev-6',
        author: 'Anika Tabassum',
        location: 'Uttara, Dhaka',
        rating: 5,
        sizePurchased: 'S',
        date: '09 Nov 2026',
        comment: 'The hidden inner button is such a thoughtful detail. Looked crisp through three back-to-back client presentations.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-6',
    slug: 'wide-leg-tailored-trousers',
    name: 'Wide-Leg Tailored Trousers',
    category: 'trousers',
    categoryLabel: 'Trousers',
    collections: ['workday-edit', 'everyday-edit', 'campus-casual'],
    price: 2750,
    salePrice: 2390,
    badge: 'SALE',
    isBestSeller: true,
    comfortTags: ['No-iron', 'Breathable'],
    description:
      'High-waisted wide-leg trousers tailored with crisp front pintuck creases, deep side-seam pockets, and an elasticated back waist inset for invisible comfort from morning commute to evening plans.',
    fabricAndCare: [
      '68% breathable viscose twill, 29% fine cotton, 3% comfort stretch',
      'Crease-resistant drape ideal for full workdays and travel',
      'Cold machine wash inside out; line dry in shade',
    ],
    fitNote: 'High rise with fluid full-length leg. Regular 30-inch inseam.',
    colors: [
      { name: 'Charcoal', hex: '#292929' },
      { name: 'Soft Beige', hex: '#DDD0BF' },
      { name: 'Deep Brown', hex: '#45352F' },
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    variants: buildVariants(
      'AUR-WLT',
      [
        { name: 'Charcoal', hex: '#292929' },
        { name: 'Soft Beige', hex: '#DDD0BF' },
        { name: 'Deep Brown', hex: '#45352F' },
      ],
      ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      { XS: 5, S: 9, M: 12, L: 10, XL: 6, XXL: 3 }
    ),
    images: [
      {
        src: '/src/assets/images/prod_poplin_wrap_top_1795852365425.jpg',
        alt: 'Wide-Leg Tailored Trousers in Charcoal with crisp front crease',
        objectPosition: '50% 86%',
        imageScaleClass: 'scale-[1.45]',
      },
      {
        src: '/src/assets/images/prod_relaxed_linen_shirt_1795852354553.jpg',
        alt: 'Wide-Leg Tailored Trousers styled in Soft Beige linen drape',
        objectPosition: '50% 82%',
        imageScaleClass: 'scale-[1.42]',
      },
    ],
    reviews: [
      {
        id: 'rev-7',
        author: 'Raisa Karim',
        location: 'Mirpur DOHS, Dhaka',
        rating: 5,
        sizePurchased: 'M',
        date: '16 Nov 2026',
        comment: 'Bought Charcoal first and came back for Soft Beige. The length sits right over flats without dragging.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-7',
    slug: 'belted-linen-day-dress',
    name: 'Belted Linen Day Dress',
    category: 'dresses',
    categoryLabel: 'Dresses',
    collections: ['summer-cotton', 'everyday-edit', 'eid-festive'],
    price: 3800,
    salePrice: 3190,
    badge: 'SALE',
    isEditorsPick: true,
    comfortTags: ['Breathable', 'Summer-safe'],
    description:
      'Featured in our seasonal campaign, this split-neck cap-sleeve linen dress balances clean architectural pleats with an effortless belted waist. Fully lined in airy cotton mulmul for total confidence in bright daylight.',
    fabricAndCare: [
      '100% washed breathable linen outer; 100% soft cotton mulmul lining',
      'Side-seam pockets and detachable matching linen waist belt',
      'Gentle cold wash; steam lightly to preserve natural texture',
    ],
    fitNote: 'Structured bodice with an A-line pleated skirt. True to size.',
    colors: [
      { name: 'Warm Ivory', hex: '#F3EEE5' },
      { name: 'Champagne Sand', hex: '#DFD0BA' },
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: buildVariants(
      'AUR-BLD',
      [
        { name: 'Warm Ivory', hex: '#F3EEE5' },
        { name: 'Champagne Sand', hex: '#DFD0BA' },
      ],
      ['XS', 'S', 'M', 'L', 'XL'],
      { XS: 4, S: 6, M: 9, L: 6, XL: 3 }
    ),
    images: [
      {
        src: '/src/assets/images/hero_aura_campaign_1795852353092.jpg',
        alt: 'Belted Linen Day Dress in Warm Ivory from the AURA Studio campaign',
        objectPosition: '66% 28%',
        imageScaleClass: 'scale-[1.28]',
      },
      {
        src: '/src/assets/images/prod_pleated_midi_dress_1795852355286.jpg',
        alt: 'Belted Linen Day Dress silhouette in Champagne Sand',
        objectPosition: '50% 20%',
      },
    ],
    reviews: [
      {
        id: 'rev-8',
        author: 'Zarin Tasnim',
        location: 'Bashundhara R/A, Dhaka',
        rating: 5,
        sizePurchased: 'S',
        date: '18 Nov 2026',
        comment: 'The cotton mulmul lining makes it completely breathable and non-sheer. Easily my favorite dress this season.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-8',
    slug: 'everyday-ivory-overshirt',
    name: 'Everyday Ivory Overshirt',
    category: 'shirts-tops',
    categoryLabel: 'Shirts & Tops',
    collections: ['soft-layers', 'campus-casual', 'everyday-edit'],
    price: 2490,
    comfortTags: ['Breathable', 'No-iron', 'Summer-safe'],
    description:
      'A slightly heavier cotton-linen twill overshirt designed to wear open over fitted tanks or buttoned cleanly on its own. Built for breezy evenings, university studios, and air-conditioned offices.',
    fabricAndCare: [
      '60% combed organic cotton, 40% textured linen twill (210 GSM)',
      'Structured collar stand with tonal matte buttons',
      'Machine wash cold; reshape and hang dry',
    ],
    fitNote: 'Intentionally relaxed layering cut. Choose your standard size.',
    colors: [
      { name: 'Warm Ivory', hex: '#F3EEE5' },
      { name: 'Soft Beige', hex: '#DDD0BF' },
      { name: 'Deep Brown', hex: '#45352F' },
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: buildVariants(
      'AUR-EIO',
      [
        { name: 'Warm Ivory', hex: '#F3EEE5' },
        { name: 'Soft Beige', hex: '#DDD0BF' },
        { name: 'Deep Brown', hex: '#45352F' },
      ],
      ['XS', 'S', 'M', 'L', 'XL'],
      { XS: 6, S: 9, M: 11, L: 7, XL: 4 }
    ),
    images: [
      {
        src: '/src/assets/images/prod_relaxed_linen_shirt_1795852354553.jpg',
        alt: 'Everyday Ivory Overshirt worn casually over tailored linen separates',
        objectPosition: '50% 20%',
        imageScaleClass: 'scale-[1.32]',
      },
      {
        src: '/src/assets/images/prod_relaxed_linen_shirt_1795852354553.jpg',
        alt: 'Full outfit styling of Everyday Ivory Overshirt',
        objectPosition: '50% 10%',
      },
    ],
    reviews: [
      {
        id: 'rev-9',
        author: 'Nafisa Islam',
        location: 'Lalmatia, Dhaka',
        rating: 5,
        sizePurchased: 'M',
        date: '21 Nov 2026',
        comment: 'Soft right out of the parcel and just the right weight for AC lecture halls without feeling bulky outside.',
        verified: true,
      },
    ],
  },
];

export const FEATURED_TESTIMONIALS = [
  {
    id: 'test-1',
    quote: 'The tailoring feels calm and deliberate—I wore the Waistcoat Co-ord from a 9 AM client brief in Gulshan to an evening dinner and never once felt overheated.',
    author: 'Maliha Chowdhury',
    role: 'Architect · Chattogram',
    productName: 'Tailored Waistcoat Co-ord',
  },
  {
    id: 'test-2',
    quote: 'Every piece arrives neatly pressed in warm cotton packaging, and the 7-day size exchange inside Dhaka took less than 24 hours without any fuss.',
    author: 'Nusrat Jahan',
    role: 'Graduate Student · Dhanmondi, Dhaka',
    productName: 'Relaxed Linen Shirt',
  },
  {
    id: 'test-3',
    quote: 'Finding modern minimalist kurtis that are genuinely breathable and understated is rare. The Dusty Rose Cotton-Silk Tunic is already my weekly staple.',
    author: 'Sadia Afrin',
    role: 'Brand Strategist · Sylhet',
    productName: 'Cotton-Silk Kurti Tunic',
  },
];

export function formatBDT(amount: number): string {
  return `${STORE_CONFIG.currencySymbol}${amount.toLocaleString('en-US')}`;
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}

export function getDiscountPercent(product: Product): number | null {
  if (!product.salePrice || product.salePrice >= product.price) return null;
  return Math.round(((product.price - product.salePrice) / product.price) * 100);
}

export function getVariantStock(product: Product, colorName: string, size: SizeCode): number {
  const found = product.variants.find((v) => v.colorName === colorName && v.size === size);
  return found ? found.stock : 0;
}

export function getProductTotalStock(product: Product): number {
  return product.variants.reduce((sum, v) => sum + v.stock, 0);
}

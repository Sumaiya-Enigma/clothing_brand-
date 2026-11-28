import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  COLLECTIONS,
  FEATURED_TESTIMONIALS,
  HERO_MEDIA,
  PRODUCTS,
  STORE_CONFIG,
  formatBDT,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { Input } from '../components/ui/Input';
import { ProductCard } from '../components/ui/ProductCard';

export const HomePage: React.FC = () => {
  const { navigate, setOccasionOpen } = useStore();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const secondaryCatalog = PRODUCTS.filter((p) => !p.isNewArrival).slice(0, 4);
  const featuredEdits = COLLECTIONS.slice(0, 3);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <main>
      {/* 1. Editorial Campaign Hero */}
      <section className="relative bg-[#F8F5F0] border-b border-[#E8DED2] overflow-hidden">
        {/* Desktop & Tablet Full-Bleed Architectural Split */}
        <div className="relative w-full min-h-[480px] md:min-h-[560px] lg:min-h-[650px] flex items-end lg:items-center">
          <div className="absolute inset-0">
            <img
              src={HERO_MEDIA.src}
              alt={HERO_MEDIA.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[72%_20%] lg:object-[62%_22%]"
            />
            {/* Measured Warm Editorial Scrim for Crisp WCAG AA Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F5F0] via-[#F8F5F0]/75 to-transparent lg:bg-gradient-to-r lg:from-[#F8F5F0]/95 lg:via-[#F8F5F0]/65 lg:to-transparent" />
          </div>

          <div className="relative z-10 aura-container py-12 md:py-16 lg:py-20">
            <div className="max-w-[540px]">
              <p className="type-label-md text-[#4F4541] mb-4">
                Autumn &amp; Transitional Edit · Dhaka Studio
              </p>
              <h1 className="type-display-lg text-[#292929]">
                Effortless Style. Everyday Confidence.
              </h1>
              <p className="type-body-lg text-[#4F4541] mt-5 max-w-[44ch]">
                Breathable pure linens, tailored workday co-ords, and contemporary cotton-silk kurtis
                designed for warm days and unhurried evenings across Bangladesh.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate({ page: 'shop' }, {})}
                >
                  SHOP NOW
                </Button>
                <button
                  type="button"
                  onClick={() => setOccasionOpen(true)}
                  className="min-h-[44px] px-2 inline-flex items-center gap-2 type-label-lg text-[#292929] hover:text-[#745754] underline underline-offset-4 aura-transition-state cursor-pointer"
                >
                  FIND YOUR STYLE
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
              <p className="mt-6 type-body-sm text-[#4F4541]">
                Cash on Delivery available · Free Dhaka delivery over{' '}
                <span className="tabular-nums">
                  {formatBDT(STORE_CONFIG.delivery.freeDhakaThreshold)}
                </span>{' '}
                · 7-day free size exchange
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. New Arrivals — Pure White Surface */}
      <section className="bg-[#FFFFFF] py-14 lg:py-[72px]">
        <div className="aura-container">
          <div className="flex items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <p className="type-label-md text-[#817570]">Just Landed</p>
              <h2 className="type-headline-lg text-[#292929] mt-1">New Arrivals</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' }, { sort: 'newest' })}
              className="min-h-[44px] inline-flex items-center gap-1.5 type-label-lg text-[#292929] hover:text-[#745754] aura-transition-state cursor-pointer whitespace-nowrap shrink-0"
            >
              VIEW ALL
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Curated Edits — Warm Ivory Surface */}
      <section className="bg-[#F8F5F0] py-14 lg:py-[72px] border-y border-[#E8DED2]">
        <div className="aura-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <p className="type-label-md text-[#817570]">Curated Capsules</p>
              <h2 className="type-headline-lg text-[#292929] mt-1">Shop by Occasion</h2>
            </div>
            <p className="type-body-md text-[#4F4541] max-w-[42ch]">
              Thoughtful silhouettes built to move between university studios, client briefings, and
              quiet weekend gatherings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEdits.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => navigate({ page: 'shop' }, { collection: col.slug })}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#EAE4DC] text-left cursor-pointer"
              >
                <EditorialImage
                  src={col.editorialImage}
                  alt={col.name}
                  objectPosition={col.objectPosition}
                  zoomOnHover
                  fallbackLabel={col.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/80 via-[#292929]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[#FFFFFF]">
                  <h3 className="type-headline-sm text-[#FFFFFF]">{col.name}</h3>
                  <p className="type-body-sm text-[#F8F5F0]/90 mt-1.5 line-clamp-2">
                    {col.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 type-label-md text-[#FFFFFF] border-b border-[#FFFFFF]/70 pb-0.5">
                    VIEW COLLECTION
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Editor's Picks & Best Sellers — Pure White Surface */}
      <section className="bg-[#FFFFFF] py-14 lg:py-[72px]">
        <div className="aura-container">
          <div className="flex items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <p className="type-label-md text-[#817570]">Wardrobe Foundations</p>
              <h2 className="type-headline-lg text-[#292929] mt-1">
                Editor&apos;s Picks &amp; Seasonal Offers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' }, {})}
              className="min-h-[44px] inline-flex items-center gap-1.5 type-label-lg text-[#292929] hover:text-[#745754] aura-transition-state cursor-pointer whitespace-nowrap shrink-0"
            >
              SHOP ALL
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
            {secondaryCatalog.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Story Editorial Container — Deep Brown (#45352F) */}
      <section className="bg-[#45352F] text-[#F8F5F0]">
        <div className="aura-container py-14 lg:py-[72px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
              <p className="type-label-md text-[#D8B4B0]">The AURA Philosophy</p>
              <h2 className="type-display-md text-[#F8F5F0] mt-3">
                Tailored for Bangladesh&apos;s Climate, Built for Quiet Longevity
              </h2>
              <p className="type-body-lg text-[#F8F5F0]/85 mt-5 max-w-[50ch]">
                AURA Studio began in Banani with a straightforward question: why should breathable,
                well-proportioned clothing feel either overly formal or fleetingly trendy? Every
                garment we cut pairs natural flax linen, long-staple cotton poplin, or light
                cotton-silk with architectural tailoring that breathes effortlessly through warm
                Dhaka days.
              </p>

              <div className="mt-8 pt-6 border-t border-[#F8F5F0]/20 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-serif text-[22px] text-[#F8F5F0] tabular-nums">100%</p>
                  <p className="type-body-sm text-[#F8F5F0]/75 mt-1">
                    Breathable natural &amp; blended fibers tested for humidity
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[22px] text-[#F8F5F0] tabular-nums">24–48h</p>
                  <p className="type-body-sm text-[#F8F5F0]/75 mt-1">
                    Express doorstep delivery inside Dhaka metro
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[22px] text-[#F8F5F0] tabular-nums">7 Days</p>
                  <p className="type-body-sm text-[#F8F5F0]/75 mt-1">
                    Complimentary size exchange anywhere in Bangladesh
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Button variant="inverse" onClick={() => navigate({ page: 'story' })}>
                  READ OUR STORY
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[360px] lg:min-h-[480px] overflow-hidden rounded-[2px] bg-[#292929]">
              <EditorialImage
                src="/src/assets/images/prod_pleated_midi_dress_1795852355286.jpg"
                alt="AURA Studio craftsmanship showcase featuring pleated champagne-beige cotton-linen dress"
                objectPosition="50% 15%"
                className="lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Attributable Reviews + Newsletter — White & Warm Ivory */}
      <section className="bg-[#FFFFFF] py-14 lg:py-[72px]">
        <div className="aura-container">
          <div className="mb-8 lg:mb-10">
            <p className="type-label-md text-[#817570]">Worn Across Bangladesh</p>
            <h2 className="type-headline-lg text-[#292929] mt-1">Notes from Our Community</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="p-6 bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px] flex flex-col justify-between"
              >
                <blockquote className="type-body-md text-[#292929]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-4 border-t border-[#E8DED2]">
                  <p className="type-title-sm text-[#292929]">{item.author}</p>
                  <p className="type-body-sm text-[#817570] mt-0.5">
                    {item.role} · {item.productName}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Newsletter Band */}
          <div className="mt-14 lg:mt-[72px] p-6 sm:p-10 lg:p-12 bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="type-label-md text-[#745754]">First Order Welcome</p>
              <h3 className="type-headline-md text-[#292929] mt-1">
                Receive 10% Off Your First Order
              </h3>
              <p className="type-body-md text-[#4F4541] mt-2 max-w-[44ch]">
                Join our private dispatch for early access to limited Eid capsules, seasonal linen
                releases, and studio styling notes.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="p-4 bg-[#FFFFFF] border border-[#E8DED2] rounded-[2px] flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#45352F] shrink-0" strokeWidth={1.75} />
                  <p className="type-body-md text-[#292929]">
                    Welcome to AURA Studio. Your 10% welcome code <strong className="font-semibold">AURA10</strong> is ready for your first order.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3" noValidate>
                  <div className="flex-1">
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="Enter your email address"
                      aria-label="Email address for 10% first-order welcome offer"
                      error={emailError}
                    />
                  </div>
                  <Button type="submit" variant="primary" className="sm:self-start">
                    SUBSCRIBE
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

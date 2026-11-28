import React from 'react';
import { CATEGORIES, STORE_CONFIG, formatBDT } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate, setSizeGuideOpen, setOccasionOpen } = useStore();

  return (
    <footer className="bg-[#F8F5F0] border-t border-[#E8DED2] text-[#292929]">
      <div className="aura-container py-14 lg:py-[72px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="font-serif text-[22px] font-medium tracking-[0.14em] uppercase text-[#292929] cursor-pointer"
            >
              AURA STUDIO
            </button>
            <p className="type-body-md text-[#4F4541] max-w-[34ch]">
              {STORE_CONFIG.slogan} Contemporary women&apos;s wardrobe essentials designed in Dhaka for
              breathability, movement, and quiet polish.
            </p>
            <div className="pt-2 space-y-1 type-body-sm text-[#817570]">
              <p>{STORE_CONFIG.contact.studioAddress}</p>
              <p>
                {STORE_CONFIG.contact.email} · {STORE_CONFIG.contact.phone}
              </p>
            </div>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="type-label-md text-[#292929]">Shop</h2>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop' }, { sort: 'newest' })}
                  className="type-body-md text-[#4F4541] hover:text-[#292929] aura-transition-state cursor-pointer"
                >
                  New Arrivals
                </button>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'shop' }, { category: cat.slug })}
                    className="type-body-md text-[#4F4541] hover:text-[#292929] aura-transition-state cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="type-label-md text-[#292929]">Customer Care</h2>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'delivery' })}
                  className="type-body-md text-[#4F4541] hover:text-[#292929] aura-transition-state cursor-pointer"
                >
                  Delivery &amp; 7-Day Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="type-body-md text-[#4F4541] hover:text-[#292929] aura-transition-state cursor-pointer"
                >
                  Size Guide (Inches)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setOccasionOpen(true)}
                  className="type-body-md text-[#4F4541] hover:text-[#292929] aura-transition-state cursor-pointer"
                >
                  Find Your Style
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'wishlist' })}
                  className="type-body-md text-[#4F4541] hover:text-[#292929] aura-transition-state cursor-pointer"
                >
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="type-body-md text-[#4F4541] hover:text-[#292929] aura-transition-state cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Bangladesh Delivery & Payments Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="type-label-md text-[#292929]">Bangladesh Service</h2>
            <div className="space-y-2 type-body-sm text-[#4F4541]">
              <p>
                Inside Dhaka: <span className="tabular-nums">{formatBDT(STORE_CONFIG.delivery.dhakaFee)}</span>{' '}
                (24–48h) · Free over{' '}
                <span className="tabular-nums">{formatBDT(STORE_CONFIG.delivery.freeDhakaThreshold)}</span>
              </p>
              <p>
                Outside Dhaka:{' '}
                <span className="tabular-nums">{formatBDT(STORE_CONFIG.delivery.outsideDhakaFee)}</span> (3–5
                business days)
              </p>
              <p>All prices are VAT-inclusive. Free 7-day size exchange nationwide.</p>
            </div>
            <div className="pt-2 border-t border-[#E8DED2] type-body-sm text-[#817570]">
              bKash · Nagad · Visa / Mastercard · Cash on Delivery
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E8DED2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 type-body-sm text-[#817570]">
          <p>© {new Date().getFullYear()} AURA Studio Bangladesh. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate({ page: 'story' })}
              className="hover:text-[#292929] aura-transition-state cursor-pointer"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'delivery' })}
              className="hover:text-[#292929] aura-transition-state cursor-pointer"
            >
              Shipping Policy
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'size-guide' })}
              className="hover:text-[#292929] aura-transition-state cursor-pointer"
            >
              Sizing
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

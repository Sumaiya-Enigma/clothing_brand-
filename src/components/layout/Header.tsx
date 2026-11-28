import React, { useState, useEffect } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, STORE_CONFIG, formatBDT } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { Badge } from '../ui/Badge';

export const Header: React.FC = () => {
  const {
    route,
    filters,
    bagCount,
    wishlist,
    navigate,
    setBagOpen,
    setSearchOpen,
    setOccasionOpen,
  } = useStore();

  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    {
      label: 'NEW IN',
      active: route.page === 'shop' && filters.sort === 'newest' && filters.category === 'all',
      onClick: () => navigate({ page: 'shop' }, { sort: 'newest' }),
    },
    {
      label: 'SHOP',
      active: route.page === 'shop' && filters.category === 'all' && filters.sort !== 'newest',
      onClick: () => navigate({ page: 'shop' }, {}),
    },
    {
      label: 'DRESSES',
      active: route.page === 'shop' && filters.category === 'dresses',
      onClick: () => navigate({ page: 'shop' }, { category: 'dresses' }),
    },
    {
      label: 'KURTIS',
      active: route.page === 'shop' && filters.category === 'kurtis-tunics',
      onClick: () => navigate({ page: 'shop' }, { category: 'kurtis-tunics' }),
    },
    {
      label: 'OUR STORY',
      active: route.page === 'story',
      onClick: () => navigate({ page: 'story' }),
    },
  ];

  return (
    <>
      {/* Slim Dismissible Announcement Bar — non-sticky on mobile to respect 15% sticky budget */}
      {announcementVisible && (
        <div className="bg-[#E8DED2] text-[#292929] border-b border-[#DFD3C5]">
          <div className="aura-container h-[36px] flex items-center justify-between gap-4">
            <div className="w-6 hidden sm:block" aria-hidden="true" />
            <p className="type-body-sm text-[#292929] text-center truncate">
              Free Dhaka delivery over {formatBDT(STORE_CONFIG.delivery.freeDhakaThreshold)} · Cash on
              Delivery available · Free {STORE_CONFIG.delivery.exchangeDays}-day size exchange
            </p>
            <button
              type="button"
              onClick={() => setAnnouncementVisible(false)}
              aria-label="Dismiss announcement"
              className="w-7 h-7 flex items-center justify-center text-[#4F4541] hover:text-[#292929] aura-transition-state shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      )}

      {/* Primary Sticky Editorial Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#E8DED2]">
        <div className="aura-container h-[60px] lg:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Left: Mobile Menu Trigger + Brand Wordmark */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden -ml-2 w-[44px] h-[44px] flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] rounded-[2px] aura-transition-state cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="font-serif text-[20px] lg:text-[23px] font-medium tracking-[0.14em] uppercase text-[#292929] whitespace-nowrap shrink-0 cursor-pointer"
            >
              AURA STUDIO
            </button>
          </div>

          {/* Center: 5 Single-Line Tracked Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-center gap-8"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`relative py-1.5 type-label-lg whitespace-nowrap shrink-0 cursor-pointer aura-transition-state ${
                  item.active
                    ? 'text-[#292929] after:content-[""] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#292929]'
                    : 'text-[#4F4541] hover:text-[#292929]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Functional Utility Actions */}
          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search garments"
              className="w-[44px] h-[44px] flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] rounded-[2px] aura-transition-state cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'wishlist' })}
              aria-label={`Wishlist (${wishlist.length} saved)`}
              className="relative w-[44px] h-[44px] flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] rounded-[2px] aura-transition-state cursor-pointer"
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-2 right-1.5 min-w-[15px] h-[15px] px-1 rounded-[2px] bg-[#D8B4B0] text-[#292929] text-[10px] font-semibold flex items-center justify-center leading-none tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`Shopping bag (${bagCount} items)`}
              className="relative w-[44px] h-[44px] flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] rounded-[2px] aura-transition-state cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
              {bagCount > 0 && (
                <Badge variant="numeric" className="absolute top-1.5 right-1">
                  {bagCount}
                </Badge>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            className="fixed inset-0 bg-[#292929]/35"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-[85vw] max-w-[340px] h-full bg-[#FFFFFF] border-r border-[#E8DED2] flex flex-col aura-drawer-enter">
            <div className="h-[60px] px-4 flex items-center justify-between border-b border-[#E8DED2]">
              <span className="font-serif text-[19px] tracking-[0.14em] uppercase text-[#292929]">
                AURA STUDIO
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-[44px] h-[44px] flex items-center justify-center text-[#292929] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
              <div>
                <p className="type-label-md text-[#817570] mb-3">Shop</p>
                <ul className="space-y-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate({ page: 'shop' }, { sort: 'newest' });
                      }}
                      className="w-full text-left py-2.5 type-title-md text-[#292929] border-b border-[#E8DED2]/60 cursor-pointer"
                    >
                      New Arrivals
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate({ page: 'shop' }, {});
                      }}
                      className="w-full text-left py-2.5 type-title-md text-[#292929] border-b border-[#E8DED2]/60 cursor-pointer"
                    >
                      Shop All
                    </button>
                  </li>
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          navigate({ page: 'shop' }, { category: cat.slug });
                        }}
                        className="w-full text-left py-2.5 type-body-md text-[#4F4541] hover:text-[#292929] border-b border-[#E8DED2]/60 cursor-pointer"
                      >
                        {cat.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="type-label-md text-[#817570] mb-3">Explore</p>
                <ul className="space-y-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setOccasionOpen(true);
                      }}
                      className="w-full text-left py-2.5 type-body-md text-[#292929] cursor-pointer"
                    >
                      Find Your Style
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate({ page: 'story' });
                      }}
                      className="w-full text-left py-2.5 type-body-md text-[#4F4541] cursor-pointer"
                    >
                      Our Story
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate({ page: 'delivery' });
                      }}
                      className="w-full text-left py-2.5 type-body-md text-[#4F4541] cursor-pointer"
                    >
                      Delivery & Returns
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate({ page: 'size-guide' });
                      }}
                      className="w-full text-left py-2.5 type-body-md text-[#4F4541] cursor-pointer"
                    >
                      Size Guide
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate({ page: 'contact' });
                      }}
                      className="w-full text-left py-2.5 type-body-md text-[#4F4541] cursor-pointer"
                    >
                      Contact Studio
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-4 border-t border-[#E8DED2] bg-[#F8F5F0]">
              <p className="type-body-sm text-[#4F4541]">
                {STORE_CONFIG.contact.studioAddress}
              </p>
              <p className="type-body-sm text-[#817570] mt-1">{STORE_CONFIG.contact.phone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

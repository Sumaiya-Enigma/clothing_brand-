import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { BagDrawer } from './components/layout/BagDrawer';
import { SearchOverlay } from './components/layout/SearchOverlay';
import { SizeGuideModal } from './components/layout/SizeGuideModal';
import { OccasionModal } from './components/layout/OccasionModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { InfoPage } from './pages/InfoPage';

const StorefrontShell: React.FC = () => {
  const { route, toast } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#292929]">
      <Header />

      <div className="flex-1">
        {route.page === 'home' && <HomePage />}
        {route.page === 'shop' && <ShopPage />}
        {route.page === 'product' && <ProductDetailPage slug={route.slug} />}
        {route.page === 'wishlist' && <WishlistPage />}
        {route.page === 'story' && <InfoPage mode="story" />}
        {route.page === 'delivery' && <InfoPage mode="delivery" />}
        {route.page === 'size-guide' && <InfoPage mode="size-guide" />}
        {route.page === 'contact' && <InfoPage mode="contact" />}
      </div>

      <Footer />

      {/* Overlays & Drawers */}
      <BagDrawer />
      <SearchOverlay />
      <SizeGuideModal />
      <OccasionModal />

      {/* Quiet Editorial Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-[#292929] text-[#F8F5F0] px-5 py-3 rounded-[2px] border border-[#45352F] type-body-sm"
        >
          {toast.text}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}

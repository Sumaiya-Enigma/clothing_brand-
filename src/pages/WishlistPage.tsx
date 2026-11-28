import React from 'react';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ui/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, navigate } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="bg-[#FFFFFF] min-h-[65vh]">
      <section className="bg-[#F8F5F0] border-b border-[#E8DED2]">
        <div className="aura-container py-10 lg:py-14">
          <p className="type-label-md text-[#817570]">Personal Edit</p>
          <h1 className="type-display-md text-[#292929] mt-1">
            Saved Wishlist ({savedProducts.length})
          </h1>
          <p className="type-body-md text-[#4F4541] mt-2">
            Keep track of the silhouettes you are considering for your wardrobe.
          </p>
        </div>
      </section>

      <section className="aura-container py-12 lg:py-16">
        {savedProducts.length === 0 ? (
          <div className="py-16 px-6 text-center bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px] max-w-[520px] mx-auto">
            <Heart className="w-7 h-7 text-[#817570] mx-auto mb-4" strokeWidth={1.5} />
            <h2 className="type-headline-sm text-[#292929]">No saved pieces yet</h2>
            <p className="type-body-md text-[#4F4541] mt-2">
              Tap the heart icon on any garment while browsing to save it to your edit.
            </p>
            <div className="mt-6">
              <Button variant="primary" onClick={() => navigate({ page: 'shop' }, {})}>
                EXPLORE COLLECTION
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

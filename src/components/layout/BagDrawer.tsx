import React, { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONFIG, formatBDT } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { Button } from '../ui/Button';

export const BagDrawer: React.FC = () => {
  const {
    bag,
    bagOpen,
    bagCount,
    bagSubtotal,
    freeDhakaRemaining,
    setBagOpen,
    updateBagQty,
    removeBagItem,
    navigate,
  } = useStore();

  const [checkoutNotice, setCheckoutNotice] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && bagOpen) setBagOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bagOpen, setBagOpen]);

  useEffect(() => {
    if (!bagOpen) setCheckoutNotice(false);
  }, [bagOpen]);

  if (!bagOpen) return null;

  const progressRatio = Math.min(
    100,
    Math.round((bagSubtotal / STORE_CONFIG.delivery.freeDhakaThreshold) * 100)
  );
  const estimatedDhakaDelivery =
    bagSubtotal === 0 || freeDhakaRemaining === 0 ? 0 : STORE_CONFIG.delivery.dhakaFee;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div className="fixed inset-0 bg-[#292929]/35" onClick={() => setBagOpen(false)} />

      <aside className="relative z-10 w-full max-w-[440px] h-full bg-[#FFFFFF] border-l border-[#E8DED2] flex flex-col aura-drawer-enter">
        {/* Header */}
        <div className="h-[64px] px-6 flex items-center justify-between border-b border-[#E8DED2]">
          <div className="flex items-baseline gap-2">
            <h2 className="type-headline-sm text-[#292929]">Your Bag</h2>
            <span className="type-body-sm text-[#817570] tabular-nums">({bagCount})</span>
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(false)}
            aria-label="Close shopping bag"
            className="w-[44px] h-[44px] -mr-2 flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] rounded-[2px] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free Dhaka Delivery Progress */}
        {bag.length > 0 && (
          <div className="px-6 py-3 bg-[#F8F5F0] border-b border-[#E8DED2]">
            <p className="type-body-sm text-[#4F4541]">
              {freeDhakaRemaining > 0 ? (
                <>
                  Add <span className="font-medium text-[#292929] tabular-nums">{formatBDT(freeDhakaRemaining)}</span>{' '}
                  more for complimentary delivery inside Dhaka.
                </>
              ) : (
                <span className="text-[#292929] font-medium">
                  Complimentary inside-Dhaka delivery unlocked.
                </span>
              )}
            </p>
            <div className="mt-2 h-[2px] w-full bg-[#E8DED2] overflow-hidden">
              <div
                className="h-full bg-[#45352F] aura-transition-state"
                style={{ width: `${progressRatio}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {bag.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 text-[#817570] mb-4" strokeWidth={1.3} />
              <p className="type-headline-sm text-[#292929]">Your bag is empty</p>
              <p className="type-body-md text-[#4F4541] mt-2 max-w-[28ch]">
                Explore breathable linens, workday tailoring, and modern cotton-silk kurtis.
              </p>
              <div className="mt-6">
                <Button
                  variant="primary"
                  onClick={() => {
                    setBagOpen(false);
                    navigate({ page: 'shop' }, {});
                  }}
                >
                  EXPLORE COLLECTION
                </Button>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8DED2]">
              {bag.map((item) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setBagOpen(false);
                      navigate({ page: 'product', slug: item.slug });
                    }}
                    className="w-[80px] aspect-[3/4] bg-[#EAE4DC] rounded-[2px] overflow-hidden shrink-0 cursor-pointer"
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: item.imageObjectPosition || '50% 20%' }}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setBagOpen(false);
                            navigate({ page: 'product', slug: item.slug });
                          }}
                          className="text-left type-title-md text-[#292929] hover:text-[#745754] truncate cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeBagItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="w-8 h-8 -mt-1 -mr-1.5 flex items-center justify-center text-[#817570] hover:text-[#BA1A1A] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                        </button>
                      </div>
                      <p className="type-body-sm text-[#817570] mt-0.5">
                        {item.colorName} · Size {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E8DED2] rounded-[2px]">
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-9 h-9 flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center type-body-sm font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-9 h-9 flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="type-title-md text-[#292929]">
                          {formatBDT(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {bag.length > 0 && (
          <div className="p-6 border-t border-[#E8DED2] bg-[#F8F5F0] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#4F4541]">
                <span>Subtotal (VAT inclusive)</span>
                <span className="tabular-nums font-medium text-[#292929]">
                  {formatBDT(bagSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#4F4541]">
                <span>Inside Dhaka delivery</span>
                <span className="tabular-nums">
                  {estimatedDhakaDelivery === 0 ? 'Complimentary' : formatBDT(estimatedDhakaDelivery)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E8DED2] flex items-center justify-between type-title-md text-[#292929]">
                <span>Estimated Total</span>
                <span className="tabular-nums">
                  {formatBDT(bagSubtotal + estimatedDhakaDelivery)}
                </span>
              </div>
            </div>

            {checkoutNotice && (
              <div className="p-3 bg-[#FFFFFF] border border-[#E8DED2] rounded-[2px] type-body-sm text-[#4F4541]">
                Your bag is saved locally. Full Dhaka/outside-Dhaka COD + SMS OTP and SSLCommerz
                checkout flow arrives in Phase 3.
              </div>
            )}

            <div className="space-y-2">
              <Button
                variant="primary"
                fullWidth
                onClick={() => setCheckoutNotice(true)}
              >
                PROCEED TO CHECKOUT
              </Button>
              <p className="text-center type-body-sm text-[#817570]">
                Cash on Delivery available · bKash · Nagad · Cards
              </p>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

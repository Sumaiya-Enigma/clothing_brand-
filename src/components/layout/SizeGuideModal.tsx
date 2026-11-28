import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SIZE_GUIDE_INCHES, STORE_CONFIG } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';

export const SizeGuideModal: React.FC = () => {
  const { sizeGuideOpen, setSizeGuideOpen } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && sizeGuideOpen) setSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sizeGuideOpen, setSizeGuideOpen]);

  if (!sizeGuideOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="AURA Studio Size Guide"
    >
      <div className="fixed inset-0 bg-[#292929]/40" onClick={() => setSizeGuideOpen(false)} />

      <div className="relative z-10 w-full max-w-[680px] bg-[#FFFFFF] border border-[#E8DED2] rounded-[2px] max-h-[90vh] overflow-y-auto aura-drawer-enter">
        <div className="px-6 py-5 border-b border-[#E8DED2] flex items-center justify-between">
          <div>
            <p className="type-label-md text-[#817570]">Fit Reference</p>
            <h2 className="type-headline-sm text-[#292929] mt-0.5">Size Guide (Inches)</h2>
          </div>
          <button
            type="button"
            onClick={() => setSizeGuideOpen(false)}
            aria-label="Close size guide"
            className="w-[44px] h-[44px] -mr-2 flex items-center justify-center text-[#292929] hover:bg-[#F8F5F0] rounded-[2px] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="type-body-md text-[#4F4541]">
            Measurements below reflect body dimensions in inches tailored for contemporary South Asian
            proportions. Between two sizes? Choose the larger size for a fluid linen drape.
          </p>

          <div className="overflow-x-auto border border-[#E8DED2]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F5F0] border-b border-[#E8DED2]">
                  <th className="py-3 px-4 type-label-md text-[#292929]">Size</th>
                  <th className="py-3 px-4 type-label-md text-[#292929]">Bust (in)</th>
                  <th className="py-3 px-4 type-label-md text-[#292929]">Waist (in)</th>
                  <th className="py-3 px-4 type-label-md text-[#292929]">Hip (in)</th>
                  <th className="py-3 px-4 type-label-md text-[#292929]">Equiv.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DED2] type-body-md tabular-nums">
                {SIZE_GUIDE_INCHES.map((row) => (
                  <tr key={row.size} className="hover:bg-[#F8F5F0]/60">
                    <td className="py-3 px-4 font-medium text-[#292929]">{row.size}</td>
                    <td className="py-3 px-4 text-[#4F4541]">{row.bust}</td>
                    <td className="py-3 px-4 text-[#4F4541]">{row.waist}</td>
                    <td className="py-3 px-4 text-[#4F4541]">{row.hip}</td>
                    <td className="py-3 px-4 text-[#817570] type-body-sm">{row.lengthNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-[#F8F5F0] border border-[#E8DED2] type-body-sm text-[#4F4541]">
            Unsure about your fit? Every order includes a complimentary{' '}
            {STORE_CONFIG.delivery.exchangeDays}-day size exchange anywhere in Bangladesh.
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { SIZE_GUIDE_INCHES, STORE_CONFIG, formatBDT } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { Input } from '../components/ui/Input';

interface InfoPageProps {
  mode: 'story' | 'delivery' | 'size-guide' | 'contact';
}

export const InfoPage: React.FC<InfoPageProps> = ({ mode }) => {
  const { navigate } = useStore();
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [message, setMessage] = useState('');

  if (mode === 'story') {
    return (
      <main className="bg-[#FFFFFF]">
        <section className="bg-[#F8F5F0] border-b border-[#E8DED2]">
          <div className="aura-container py-12 lg:py-16">
            <p className="type-label-md text-[#817570]">Our Story</p>
            <h1 className="type-display-md text-[#292929] mt-2 max-w-[20ch]">
              Designed in Dhaka for Calm, Everyday Confidence
            </h1>
          </div>
        </section>

        <section className="aura-container py-12 lg:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5 type-body-lg text-[#4F4541]">
            <p>
              AURA Studio was founded for university students, young professionals, and working women
              across Bangladesh who value understated elegance over seasonal noise.
            </p>
            <p>
              We build every release around three practical standards: fabrics that genuinely breathe
              in humid weather, architectural silhouettes that stay composed from morning commutes to
              evening plans, and transparent VAT-inclusive pricing without inflated markups.
            </p>
            <p>
              From washed flax linen shirts to pintucked dusty-rose cotton-silk kurtis, each pattern
              is graded carefully in our Banani studio and finished in small, quality-checked batches.
            </p>
            <div className="pt-4">
              <Button variant="primary" onClick={() => navigate({ page: 'shop' }, {})}>
                EXPLORE THE COLLECTION
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] rounded-[2px] overflow-hidden bg-[#EAE4DC]">
            <EditorialImage
              src="/src/assets/images/hero_aura_campaign_1795852353092.jpg"
              alt="AURA Studio editorial campaign"
              objectPosition="64% 24%"
            />
          </div>
        </section>
      </main>
    );
  }

  if (mode === 'delivery') {
    return (
      <main className="bg-[#FFFFFF]">
        <section className="bg-[#F8F5F0] border-b border-[#E8DED2]">
          <div className="aura-container py-12 lg:py-16">
            <p className="type-label-md text-[#817570]">Customer Care</p>
            <h1 className="type-display-md text-[#292929] mt-2">Delivery &amp; 7-Day Returns</h1>
          </div>
        </section>

        <section className="aura-container py-12 lg:py-[72px] grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px] space-y-2">
            <p className="type-label-md text-[#745754]">Inside Dhaka</p>
            <h2 className="type-headline-sm text-[#292929] tabular-nums">
              {formatBDT(STORE_CONFIG.delivery.dhakaFee)} · 24–48 Hours
            </h2>
            <p className="type-body-md text-[#4F4541]">
              Complimentary delivery inside Dhaka metro on orders over{' '}
              <span className="tabular-nums">
                {formatBDT(STORE_CONFIG.delivery.freeDhakaThreshold)}
              </span>
              . Cash on Delivery orders are confirmed via SMS before dispatch.
            </p>
          </div>

          <div className="p-6 bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px] space-y-2">
            <p className="type-label-md text-[#745754]">Outside Dhaka</p>
            <h2 className="type-headline-sm text-[#292929] tabular-nums">
              {formatBDT(STORE_CONFIG.delivery.outsideDhakaFee)} · 3–5 Days
            </h2>
            <p className="type-body-md text-[#4F4541]">
              Nationwide doorstep courier delivery across Chattogram, Sylhet, Rajshahi, Khulna, and
              all 64 districts with tracking updates.
            </p>
          </div>

          <div className="p-6 bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px] space-y-2">
            <p className="type-label-md text-[#745754]">Free Size Exchange</p>
            <h2 className="type-headline-sm text-[#292929]">
              {STORE_CONFIG.delivery.exchangeDays} Days Nationwide
            </h2>
            <p className="type-body-md text-[#4F4541]">
              Unworn garments with original tags can be exchanged for another size free of charge
              within {STORE_CONFIG.delivery.exchangeDays} days of delivery anywhere in Bangladesh.
            </p>
          </div>
        </section>
      </main>
    );
  }

  if (mode === 'size-guide') {
    return (
      <main className="bg-[#FFFFFF]">
        <section className="bg-[#F8F5F0] border-b border-[#E8DED2]">
          <div className="aura-container py-12 lg:py-16">
            <p className="type-label-md text-[#817570]">Fit &amp; Tailoring</p>
            <h1 className="type-display-md text-[#292929] mt-2">Size Guide (Inches)</h1>
          </div>
        </section>

        <section className="aura-container py-12 lg:py-[72px] max-w-[900px]">
          <div className="overflow-x-auto border border-[#E8DED2]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F5F0] border-b border-[#E8DED2]">
                  <th className="py-3.5 px-4 type-label-md text-[#292929]">Size</th>
                  <th className="py-3.5 px-4 type-label-md text-[#292929]">Bust (in)</th>
                  <th className="py-3.5 px-4 type-label-md text-[#292929]">Waist (in)</th>
                  <th className="py-3.5 px-4 type-label-md text-[#292929]">Hip (in)</th>
                  <th className="py-3.5 px-4 type-label-md text-[#292929]">Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DED2] type-body-md tabular-nums">
                {SIZE_GUIDE_INCHES.map((row) => (
                  <tr key={row.size}>
                    <td className="py-3.5 px-4 font-medium text-[#292929]">{row.size}</td>
                    <td className="py-3.5 px-4 text-[#4F4541]">{row.bust}</td>
                    <td className="py-3.5 px-4 text-[#4F4541]">{row.waist}</td>
                    <td className="py-3.5 px-4 text-[#4F4541]">{row.hip}</td>
                    <td className="py-3.5 px-4 text-[#817570]">{row.lengthNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-[#FFFFFF]">
      <section className="bg-[#F8F5F0] border-b border-[#E8DED2]">
        <div className="aura-container py-12 lg:py-16">
          <p className="type-label-md text-[#817570]">Client Concierge</p>
          <h1 className="type-display-md text-[#292929] mt-2">Contact AURA Studio</h1>
        </div>
      </section>

      <section className="aura-container py-12 lg:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="type-headline-sm text-[#292929]">Dhaka Studio</h2>
          <p className="type-body-md text-[#4F4541]">{STORE_CONFIG.contact.studioAddress}</p>
          <p className="type-body-md text-[#4F4541]">
            Phone: {STORE_CONFIG.contact.phone}
            <br />
            Email: {STORE_CONFIG.contact.email}
            <br />
            Hours: {STORE_CONFIG.contact.hours}
          </p>
        </div>

        <div className="lg:col-span-7">
          {contactSubmitted ? (
            <div className="p-6 bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px] flex items-start gap-3">
              <Check className="w-5 h-5 text-[#45352F] mt-0.5 shrink-0" />
              <div>
                <p className="type-title-md text-[#292929]">Message received</p>
                <p className="type-body-md text-[#4F4541] mt-1">
                  Our Banani care team will respond within one business day.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim() || !contactEmail.trim() || !message.trim()) return;
                setContactSubmitted(true);
              }}
              className="space-y-4 p-6 bg-[#F8F5F0] border border-[#E8DED2] rounded-[2px]"
            >
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
              />
              <Input
                label="Email Address"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
              <div>
                <label
                  htmlFor="contact-message"
                  className="block type-label-md text-[#4F4541] mb-2"
                >
                  How can we help?
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Sizing question, fabric detail, or delivery inquiry..."
                  className="w-full bg-[#FFFFFF] border border-[#E8DED2] focus:border-[#292929] focus:outline-none rounded-[2px] px-3.5 py-2.5 type-body-md text-[#292929] placeholder:text-[#817570]"
                />
              </div>
              <Button type="submit" variant="primary">
                SEND MESSAGE
              </Button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};

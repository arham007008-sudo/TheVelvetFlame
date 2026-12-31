import { useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Truck,
  ShieldCheck,
  Smartphone,
  Landmark,
  Banknote,
} from 'lucide-react';
import { BRAND_ASSETS, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/products';
import { CandleImage } from './CandleImage';

interface FooterProps {
  onOpenBag: () => void;
  onOpenOrders: () => void;
}

const PAYMENT_MARKS = [
  { label: 'JazzCash', icon: Smartphone },
  { label: 'Easypaisa', icon: Smartphone },
  { label: 'Bank / Raast', icon: Landmark },
  { label: 'Cash on Delivery', icon: Banknote },
] as const;

export function Footer({ onOpenBag, onOpenOrders }: FooterProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY.replace(/\s+/g, ''));
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <footer
      id="order-footer"
      className="bg-surface-dusk text-on-surface-dusk border-t border-rose/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-16 pb-24 sm:pb-10">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-rose/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3.5">
              <CandleImage
                src={BRAND_ASSETS.logo}
                alt="The Velvet Flame by ain logo"
                variant="dark"
                fallbackLabel="VF"
                className="w-12 h-12 rounded-full object-cover ring-1 ring-rose/35 shrink-0"
              />
              <div>
                <p className="font-display text-[22px] leading-[1.1] font-medium text-on-surface-dusk">
                  The Velvet Flame
                </p>
                <p className="font-script text-[24px] leading-[1] text-rose -mt-0.5">by ain</p>
              </div>
            </div>

            <p className="font-body text-[14px] leading-[22px] text-muted-dusk max-w-[36ch]">
              Handcrafted scented candles poured in small batches in Pakistan, made to bring a
              calm, lasting glow to your home.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 font-label text-[13px] font-semibold text-on-primary hover:bg-plum/90 transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={onOpenBag}
                className="inline-flex items-center justify-center rounded-full border border-rose/35 px-5 py-2.5 font-label text-[13px] font-semibold text-on-surface-dusk hover:bg-rose/10 transition-colors duration-150 whitespace-nowrap"
              >
                Open bag
              </button>
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-headline text-[17px] leading-[24px] font-medium text-on-surface-dusk">
              Explore
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              <a
                href="#origin"
                className="font-body text-[14px] text-muted-dusk hover:text-rose transition-colors w-fit"
              >
                Our Story
              </a>
              <a
                href="#collection"
                className="font-body text-[14px] text-muted-dusk hover:text-rose transition-colors w-fit"
              >
                Collection
              </a>
              <a
                href="#promise"
                className="font-body text-[14px] text-muted-dusk hover:text-rose transition-colors w-fit"
              >
                Our Promise
              </a>
              <button
                type="button"
                onClick={onOpenBag}
                className="font-body text-[14px] text-muted-dusk hover:text-rose transition-colors w-fit text-left"
              >
                Checkout &amp; Bag
              </button>
              <button
                type="button"
                onClick={onOpenOrders}
                className="font-body text-[14px] text-muted-dusk hover:text-rose transition-colors w-fit text-left"
              >
                Order history
              </button>
            </nav>
          </div>

          {/* Order & Payment Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-headline text-[17px] leading-[24px] font-medium text-on-surface-dusk">
              Order &amp; Payment
            </h3>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rose/10">
                <div>
                  <p className="font-body text-[12px] text-muted-dusk">WhatsApp orders</p>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-[15px] font-semibold text-on-surface-dusk tabular-nums hover:text-rose transition-colors"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy WhatsApp number"
                  className="inline-flex items-center gap-1 rounded-full border border-rose/25 bg-on-surface-dusk/5 px-3 py-1.5 font-label text-[12px] font-semibold text-muted-dusk hover:text-on-surface-dusk hover:border-rose/45 transition-colors whitespace-nowrap"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-flame" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-2.5 text-[13px] leading-[19px] text-muted-dusk">
                <Truck className="w-4 h-4 text-flame shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Nationwide delivery in 3&ndash;5 days. Free standard shipping on orders over Rs
                  5,000.
                </span>
              </div>
            </div>

            <div className="pt-1 flex flex-col gap-2">
              <p className="font-label text-[12px] font-semibold text-muted-dusk">
                Accepted payment methods
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENT_MARKS.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-[10px] border border-rose/18 bg-on-surface-dusk/[0.04] px-2.5 py-2 text-[12px] font-label font-semibold text-on-surface-dusk/90"
                  >
                    <Icon className="w-3.5 h-3.5 text-rose shrink-0" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Care & Returns Column */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-headline text-[17px] leading-[24px] font-medium text-on-surface-dusk">
              Candle Care &amp; Returns
            </h3>
            <p className="font-body text-[14px] leading-[22px] text-muted-dusk text-pretty">
              Trim the wick to 5mm before each lighting, place on a heat-safe tray away from
              drafts, and never leave a burning candle unattended.
            </p>
            <div className="pt-2.5 mt-1 border-t border-rose/10 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-rose shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-body text-[13px] leading-[20px] text-muted-dusk text-pretty">
                Damaged items are replaced or refunded when reported within{' '}
                <span className="text-on-surface-dusk font-semibold">48 hours</span> of delivery.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px] text-muted-dusk/85">
          <p>&copy; {new Date().getFullYear()} The Velvet Flame by ain. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>Handcrafted in Pakistan</span>
            <span className="text-rose/40" aria-hidden="true">
              &middot;
            </span>
            <span>Until the next little light</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

import { type RefObject, useState } from 'react';
import { Flame, Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';
import { CandleImage } from './CandleImage';

interface HeroProps {
  isLit: boolean;
  bagCount: number;
  bagBump: boolean;
  headerBagRef: RefObject<HTMLButtonElement | null>;
  onToggleLight: () => void;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#origin', label: 'Our Story' },
  { href: '#collection', label: 'Collection' },
  { href: '#promise', label: 'Promise' },
  { href: '#order-footer', label: 'Order' },
];

export function Hero({
  isLit,
  bagCount,
  bagBump,
  headerBagRef,
  onToggleLight,
  onOpenBag,
}: HeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Sticky Website Header */}
      <nav
        aria-label="Primary navigation"
        className="sticky top-0 z-30 bg-surface-dusk/95 backdrop-blur-md border-b border-rose/15 text-on-surface-dusk"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-[19px] sm:text-[21px] font-medium tracking-[-0.2px] text-on-surface-dusk hover:text-rose transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            The Velvet Flame
          </a>

          {/* Zone 2: Primary Website Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-[13px] font-semibold tracking-[0.1px] text-on-surface-dusk/85 hover:text-rose transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Zone 3: Bag Action + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              ref={headerBagRef}
              type="button"
              onClick={onOpenBag}
              className={`inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2 text-on-primary hover:bg-plum/90 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                bagBump ? 'bag-bump' : ''
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-on-primary" aria-hidden="true" />
              <span className="font-label text-[13px] font-semibold tabular-nums">
                Bag ({bagCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-dusk hover:bg-rose/15 transition-colors duration-150 shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-rose/15 bg-surface-dusk px-5 py-4">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-label text-[15px] font-semibold text-on-surface-dusk/90 hover:text-rose py-1.5 transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <header className="bg-surface-dusk text-on-surface-dusk relative overflow-hidden">
        {/* Hero Editorial Split */}
        <div
          id="top"
          className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8"
        >
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            {/* Round Logo beside Brand Name */}
            <div className="flex items-center gap-4">
              <CandleImage
                src={BRAND_ASSETS.logo}
                alt="The Velvet Flame by ain logo"
                variant="dark"
                fallbackLabel="VF"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-2 ring-rose/40 shrink-0"
              />
              <div>
                <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.08] tracking-[-0.5px] font-medium text-on-surface-dusk text-balance">
                  The Velvet Flame
                </h1>
                <p className="font-script text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.1] text-rose -mt-1">
                  by ain
                </p>
              </div>
            </div>

            <p className="font-body text-[17px] sm:text-[18px] leading-[1.55] text-muted-dusk max-w-[42ch] text-pretty">
              Handcrafted scented candles made in Pakistan, poured to glow in your home.
            </p>

            <a
              href="#collection"
              className="inline-flex items-center justify-center rounded-full bg-plum px-8 py-4 text-on-primary shadow-md hover:bg-plum/90 transition-colors duration-150 whitespace-nowrap"
            >
              <span className="font-label text-[15px] font-semibold tracking-[0.1px]">
                Shop the candles
              </span>
            </a>
          </div>

          {/* Stage Hero Photo of 4 Lit Candles */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-[32px] overflow-hidden border border-rose/20 shadow-2xl bg-surface-dusk">
              <CandleImage
                src={BRAND_ASSETS.heroCandles}
                alt="Four handcrafted lit candles glowing warmly"
                variant="dark"
                fallbackLabel="The Velvet Flame"
                className={`w-full aspect-[16/10] object-cover transition-[filter,transform] duration-[600ms] ease-in-out ${
                  isLit ? 'brightness-100 saturate-100 scale-[1.015]' : 'brightness-50 saturate-75'
                }`}
              />

              {/* Warm Flame Glow Overlay (revealed when lit) */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 hero-candle-glow transition-opacity duration-[600ms] ease-in-out ${
                  isLit ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Centered Bottom Frosted-Glass Pill Button */}
              <div className="absolute inset-0 flex items-end justify-center p-5 sm:p-6">
                <button
                  type="button"
                  onClick={onToggleLight}
                  aria-pressed={isLit}
                  className="inline-flex items-center gap-2 rounded-full bg-surface-dusk/70 backdrop-blur-md border border-rose/50 px-7 sm:px-8 py-2.5 text-on-surface-dusk shadow-lg hover:bg-surface-dusk/85 transition-colors duration-150 whitespace-nowrap"
                >
                  <Flame
                    className={`w-[18px] h-[18px] transition-colors duration-300 ${
                      isLit ? 'text-flame fill-flame' : 'text-flame/90 fill-flame/80'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-label text-[15px] font-semibold tracking-[0.1px]">
                    {isLit ? 'Dim the light' : 'Light the candle'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

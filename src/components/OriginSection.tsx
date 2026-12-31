import { BRAND_ASSETS } from '../data/products';
import { CandleImage } from './CandleImage';

export function OriginSection() {
  return (
    <section id="origin" className="bg-surface text-on-surface py-12 sm:py-16 lg:py-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="relative p-2.5 rounded-[32px] border border-outline-soft bg-surface-card shadow-sm max-w-md mx-auto lg:max-w-none">
            <div className="overflow-hidden rounded-[22px] bg-surface">
              <CandleImage
                src={BRAND_ASSETS.originAin}
                alt="Ain holding a lavender bloom handcrafted candle"
                fallbackLabel="Ain in the studio"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-start gap-4 lg:pl-6">
          <span className="font-label text-[13px] font-semibold tracking-[0.1px] text-plum">
            Our Origin
          </span>
          <h2 className="font-headline text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.15] tracking-[-0.25px] font-medium text-on-surface text-balance">
            It began with a{' '}
            <span className="font-script text-[36px] sm:text-[42px] lg:text-[46px] text-plum font-normal whitespace-nowrap">
              love of making
            </span>
          </h2>
          <p className="font-body text-[16px] sm:text-[18px] leading-[1.6] text-muted-ink max-w-[60ch] text-pretty">
            Ain was always drawn to arts and handicrafts—quiet afternoons spent shaping, blending,
            and creating things by hand. Among every craft she explored, scented candles became her
            favourite: a gentle way to turn ordinary evenings into warm, memorable moments.
          </p>
        </div>
      </div>
    </section>
  );
}

import { Flame, Flower2, PenLine, MessageSquareHeart, Trash2 } from 'lucide-react';
import type { ReviewEntry } from '../data/products';

interface PromiseSectionProps {
  reviews: ReviewEntry[];
  onOpenReview: () => void;
  onDeleteReview: (reviewId: string) => void;
}

export function PromiseSection({ reviews, onOpenReview, onDeleteReview }: PromiseSectionProps) {
  return (
    <section id="promise" className="bg-surface text-on-surface py-14 sm:py-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div>
            <span className="font-label text-[13px] font-semibold tracking-[0.1px] text-plum">
              Our Promise
            </span>
            <h2 className="font-headline text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.15] tracking-[-0.25px] font-medium text-on-surface mt-1 text-balance">
              Crafted to stay{' '}
              <span className="font-script text-[38px] sm:text-[44px] lg:text-[48px] text-plum font-normal whitespace-nowrap">
                with you
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="rounded-[24px] bg-surface-card border border-outline-soft p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-primary-soft flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5 text-plum fill-plum/85" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-[20px] leading-[26px] font-medium text-on-surface">
                  Long lasting
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-muted-ink mt-1 text-pretty">
                  Slow, steady-burning wax blends poured so each candle glows through unhurried
                  evenings.
                </p>
              </div>
            </div>

            <div className="rounded-[24px] bg-surface-card border border-outline-soft p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-primary-soft flex items-center justify-center shrink-0">
                <Flower2 className="w-5 h-5 text-plum" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-[20px] leading-[26px] font-medium text-on-surface">
                  Beautifully scented
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-muted-ink mt-1 text-pretty">
                  Balanced floral, woody, and sweet notes that softly fill your room without
                  overpowering it.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Review Card (empty state until user submits notes) */}
        <div className="lg:col-span-6">
          <article className="rounded-[24px] bg-surface-card p-6 sm:p-8 text-on-surface-card shadow-sm border border-outline-soft flex flex-col items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-surface-blush flex items-center justify-center">
              <PenLine className="w-5 h-5 text-plum" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-[26px] leading-[32px] font-medium text-on-surface-card">
              {reviews.length === 0
                ? 'Your words could be first'
                : `Shared notes (${reviews.length})`}
            </h3>

            {reviews.length === 0 ? (
              <p className="font-body text-[15px] leading-[24px] text-muted-ink text-pretty">
                No reviews yet. Lit one of our candles in your space? Tell us how it made your room
                feel.
              </p>
            ) : (
              <div className="w-full flex flex-col gap-3">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-[16px] bg-surface-blush p-4 text-on-surface-blush flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-body text-[15px] leading-[24px] text-pretty">
                        &ldquo;{review.text}&rdquo;
                      </p>
                      <p className="font-label text-[12px] font-semibold text-plum mt-2">
                        &mdash; {review.author}
                        {review.candleName ? ` · ${review.candleName}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteReview(review.id)}
                      aria-label={`Remove note by ${review.author}`}
                      className="w-8 h-8 rounded-full text-muted-ink hover:text-plum hover:bg-surface-card/70 flex items-center justify-center shrink-0 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onOpenReview}
              className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-2.5 text-on-primary hover:bg-plum/90 transition-colors duration-150 whitespace-nowrap"
            >
              <MessageSquareHeart className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-[15px] font-semibold">Share a review</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

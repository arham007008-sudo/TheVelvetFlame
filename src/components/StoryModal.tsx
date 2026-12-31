import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Share2,
  X,
} from 'lucide-react';
import { type Product, formatPKR, getProductShareText } from '../data/products';
import { CandleImage } from './CandleImage';

interface StoryModalProps {
  product: Product | null;
  products: Product[];
  wishlist: string[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onShareProduct: (message: string) => void;
  onAddToBag: (product: Product, sourceEl: HTMLElement | null, quantity?: number) => void;
}

export function StoryModal({
  product,
  products,
  wishlist,
  onClose,
  onSelectProduct,
  onToggleWishlist,
  onShareProduct,
  onAddToBag,
}: StoryModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  const currentIndex = product ? products.findIndex((p) => p.id === product.id) : -1;
  const prevProduct =
    currentIndex >= 0 ? products[(currentIndex - 1 + products.length) % products.length] : null;
  const nextProduct =
    currentIndex >= 0 ? products[(currentIndex + 1) % products.length] : null;

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProduct) onSelectProduct(prevProduct);
      if (e.key === 'ArrowRight' && nextProduct) onSelectProduct(nextProduct);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, prevProduct, nextProduct, onClose, onSelectProduct]);

  if (!product) return null;

  const isSaved = wishlist.includes(product.id);

  const handleShare = async () => {
    const text = getProductShareText(product);
    const shareUrl = `${window.location.origin}${window.location.pathname}#collection`;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: product.name, text, url: shareUrl });
        return;
      } catch {
        // User cancelled or share failed; fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${shareUrl}`);
      onShareProduct(`Copied ${product.name} details to share`);
    } catch {
      onShareProduct('Unable to copy right now');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5 sm:p-6 bg-surface-dusk/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="story-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-enter relative w-full max-w-2xl bg-surface text-on-surface rounded-[32px] border border-outline-soft shadow-2xl p-6 sm:p-8 my-8"
      >
        {/* Tiny Lit Candles Around the Box */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 left-7 flex flex-col items-center"
        >
          <div className="w-3 h-4 rounded-full bg-flame blur-[1px] tiny-flame shadow-lg" />
          <div className="w-2.5 h-5 rounded-t-sm bg-surface-blush border border-outline-soft" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 right-14 flex flex-col items-center"
        >
          <div className="w-3 h-4 rounded-full bg-flame blur-[1px] tiny-flame-delay shadow-lg" />
          <div className="w-2.5 h-5 rounded-t-sm bg-surface-blush border border-outline-soft" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 left-12 flex flex-col items-center"
        >
          <div className="w-2.5 h-3.5 rounded-full bg-flame blur-[1px] tiny-flame-delay" />
          <div className="w-2 h-4 rounded-t-sm bg-surface-blush border border-outline-soft" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 right-10 flex flex-col items-center"
        >
          <div className="w-2.5 h-3.5 rounded-full bg-flame blur-[1px] tiny-flame" />
          <div className="w-2 h-4 rounded-t-sm bg-surface-blush border border-outline-soft" />
        </div>

        {/* Top-right modal utility buttons */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${product.name}`}
            className="w-9 h-9 rounded-full bg-surface-blush text-on-surface-blush flex items-center justify-center hover:bg-outline-soft/50 transition-colors duration-150"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onToggleWishlist(product)}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-150 ${
              isSaved
                ? 'bg-primary-soft text-plum border border-outline-soft'
                : 'bg-surface-blush text-on-surface-blush hover:bg-outline-soft/50'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-plum text-plum' : ''}`} />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close story"
            className="w-9 h-9 rounded-full bg-surface-blush text-on-surface-blush flex items-center justify-center hover:bg-outline-soft/50 transition-colors duration-150"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-5">
            <div className="overflow-hidden rounded-[24px] bg-surface-blush border border-outline-soft">
              <CandleImage
                src={product.image}
                alt={product.name}
                fallbackLabel={product.name}
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>

          <div className="sm:col-span-7 flex flex-col gap-4 pr-1 sm:pt-4">
            <div>
              <div className="flex items-center gap-2 text-[12px] font-label font-semibold tracking-[0.2px] text-plum">
                <span>Candle Story</span>
                {currentIndex >= 0 && (
                  <>
                    <span className="text-outline-soft" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="text-muted-ink tabular-nums">
                      {currentIndex + 1} of {products.length}
                    </span>
                  </>
                )}
              </div>
              <h3
                id="story-modal-title"
                className="font-headline text-[26px] leading-[32px] font-medium text-on-surface mt-1"
              >
                {product.name}
              </h3>
              <p className="font-label text-[15px] font-semibold text-gold tabular-nums mt-1">
                {formatPKR(product.price)}
              </p>
            </div>

            <p className="font-body text-[15px] leading-[24px] text-muted-ink text-pretty">
              {product.story}
            </p>

            <p className="font-body text-[13px] leading-[20px] text-plum/90 italic">
              {product.note}
            </p>

            <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-outline-soft">
              <div>
                <dt className="font-label text-[12px] font-semibold text-muted-ink">Shape</dt>
                <dd className="font-body text-[13px] leading-[18px] text-on-surface mt-0.5">
                  {product.shape}
                </dd>
              </div>
              <div>
                <dt className="font-label text-[12px] font-semibold text-muted-ink">Colour</dt>
                <dd className="font-body text-[13px] leading-[18px] text-on-surface mt-0.5">
                  {product.colour}
                </dd>
              </div>
              <div>
                <dt className="font-label text-[12px] font-semibold text-muted-ink">Detail</dt>
                <dd className="font-body text-[13px] leading-[18px] text-on-surface mt-0.5">
                  {product.detail}
                </dd>
              </div>
            </dl>

            {/* Quantity selector + Add to bag */}
            <div className="pt-1 flex items-center gap-2.5">
              <div className="inline-flex items-center gap-1 rounded-full bg-surface-blush border border-outline-soft p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full bg-surface-card text-on-surface flex items-center justify-center hover:bg-primary-soft transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-label text-[14px] font-semibold w-7 text-center tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full bg-surface-card text-on-surface flex items-center justify-center hover:bg-primary-soft transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  onAddToBag(product, e.currentTarget, quantity);
                  onClose();
                }}
                className="flex-1 rounded-full bg-plum px-5 py-3 text-on-primary hover:bg-plum/90 transition-colors duration-150 whitespace-nowrap"
              >
                <span className="font-label text-[14px] font-semibold tabular-nums">
                  Add &middot; {formatPKR(product.price * quantity)}
                </span>
              </button>
            </div>

            {/* Previous / Next candle gallery controls */}
            {prevProduct && nextProduct && products.length > 1 && (
              <div className="flex items-center justify-between pt-2 border-t border-outline-soft/70">
                <button
                  type="button"
                  onClick={() => onSelectProduct(prevProduct)}
                  className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-muted-ink hover:text-plum transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span className="truncate max-w-[130px]">{prevProduct.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(nextProduct)}
                  className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-muted-ink hover:text-plum transition-colors"
                >
                  <span className="truncate max-w-[130px]">{nextProduct.name}</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

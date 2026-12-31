import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  PRODUCTS,
  type Product,
  type ReviewEntry,
} from './data/products';
import { Hero } from './components/Hero';
import { OriginSection } from './components/OriginSection';
import { CollectionSection, type CollectionFilter } from './components/CollectionSection';
import { PromiseSection } from './components/PromiseSection';
import { Footer } from './components/Footer';
import { StoryModal } from './components/StoryModal';
import { BagModal, type BagModalInitialStep } from './components/BagModal';
import { ReviewModal } from './components/ReviewModal';
import { Toast, type ToastState } from './components/Toast';

const CART_STORAGE_KEY = 'velvet-flame-cart';
const REVIEWS_STORAGE_KEY = 'velvet-flame-reviews';
const WISHLIST_STORAGE_KEY = 'velvet-flame-wishlist';

function loadStoredCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: Record<string, number> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === 'number' && val > 0 && PRODUCTS.some((p) => p.id === key)) {
        result[key] = Math.floor(val);
      }
    }
    return result;
  } catch {
    return {};
  }
}

function loadStoredReviews(): ReviewEntry[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ReviewEntry =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.author === 'string' &&
        typeof item.text === 'string'
    );
  } catch {
    return [];
  }
}

function loadStoredWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is string => typeof id === 'string' && PRODUCTS.some((p) => p.id === id)
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [isHeroLit, setIsHeroLit] = useState(false);
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('all');
  const [cart, setCart] = useState<Record<string, number>>(() => loadStoredCart());
  const [wishlist, setWishlist] = useState<string[]>(() => loadStoredWishlist());
  const [reviews, setReviews] = useState<ReviewEntry[]>(() => loadStoredReviews());

  const [storyProduct, setStoryProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagInitialStep, setBagInitialStep] = useState<BagModalInitialStep>('bag');
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [bagBump, setBagBump] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const floatingBagRef = useRef<HTMLButtonElement | null>(null);
  const headerBagRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const bumpTimeoutRef = useRef<number | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (storyProduct || isBagOpen || isReviewOpen) return;
      e.preventDefault();
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => searchInputRef.current?.focus(), 250);
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [storyProduct, isBagOpen, isReviewOpen]);

  useEffect(() => {
    return () => {
      if (bumpTimeoutRef.current !== null) window.clearTimeout(bumpTimeoutRef.current);
      if (toastTimeoutRef.current !== null) window.clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  const showToast = useCallback(
    (message: string, actionLabel?: string, onAction?: () => void) => {
      setToast({ id: Date.now(), message, actionLabel, onAction });
      if (toastTimeoutRef.current !== null) window.clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = window.setTimeout(() => setToast(null), 3200);
    },
    []
  );

  const openBag = useCallback((step: BagModalInitialStep = 'bag') => {
    setBagInitialStep(step);
    setIsBagOpen(true);
  }, []);

  const totalItems = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const triggerBagBump = useCallback(() => {
    setBagBump(false);
    window.requestAnimationFrame(() => {
      setBagBump(true);
      if (bumpTimeoutRef.current !== null) window.clearTimeout(bumpTimeoutRef.current);
      bumpTimeoutRef.current = window.setTimeout(() => setBagBump(false), 300);
    });
  }, []);

  const arcOrbToBag = useCallback(
    (sourceEl: HTMLElement | null) => {
      const candidates = [headerBagRef.current, floatingBagRef.current];
      const bagBtn = candidates.find((el) => el && el.getBoundingClientRect().width > 0) || null;
      if (!sourceEl || !bagBtn) {
        triggerBagBump();
        return;
      }

      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || typeof document.createElement('div').animate !== 'function') {
        triggerBagBump();
        return;
      }

      const start = sourceEl.getBoundingClientRect();
      const end = bagBtn.getBoundingClientRect();

      const orb = document.createElement('div');
      orb.className = 'fixed z-50 w-4 h-4 rounded-full bg-flame shadow-lg pointer-events-none';
      orb.style.left = `${start.left + start.width / 2 - 8}px`;
      orb.style.top = `${start.top + start.height / 2 - 8}px`;
      document.body.appendChild(orb);

      const dx = end.left + end.width / 2 - (start.left + start.width / 2);
      const dy = end.top + end.height / 2 - (start.top + start.height / 2);

      const anim = orb.animate(
        [
          { transform: 'translate(0, 0) scale(1)', opacity: 1 },
          {
            transform: `translate(${dx * 0.5}px, ${Math.min(dy * 0.5, -60)}px) scale(1.25)`,
            opacity: 0.95,
          },
          { transform: `translate(${dx}px, ${dy}px) scale(0.4)`, opacity: 0.2 },
        ],
        { duration: 550, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
      );

      anim.onfinish = () => {
        orb.remove();
        triggerBagBump();
      };
    },
    [triggerBagBump]
  );

  const handleAddToBag = useCallback(
    (product: Product, sourceEl: HTMLElement | null, quantity = 1) => {
      setCart((prev) => ({
        ...prev,
        [product.id]: (prev[product.id] || 0) + quantity,
      }));
      arcOrbToBag(sourceEl);
      showToast(
        quantity > 1 ? `Added ${quantity}x ${product.name}` : `Added ${product.name} to bag`,
        'View bag',
        () => openBag('bag')
      );
    },
    [arcOrbToBag, showToast, openBag]
  );

  const handleQuickAdd = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setCart((prev) => ({
        ...prev,
        [productId]: (prev[productId] || 0) + 1,
      }));
      if (product) showToast(`Added ${product.name} to bag`);
    },
    [showToast]
  );

  const handleReorder = useCallback(
    (items: { productId: string; qty: number }[]) => {
      setCart((prev) => {
        const next = { ...prev };
        for (const item of items) {
          if (PRODUCTS.some((p) => p.id === item.productId)) {
            next[item.productId] = (next[item.productId] || 0) + item.qty;
          }
        }
        return next;
      });
      showToast('Previous order added to your bag');
    },
    [showToast]
  );

  const handleChangeQty = useCallback((productId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[productId] || 0) + delta);
      if (nextQty === 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: nextQty };
    });
  }, []);

  const handleRemoveItem = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      const removedQty = cart[productId] || 0;
      setCart((prev) => {
        const next = { ...prev };
        delete next[productId];
        return next;
      });
      if (product && removedQty > 0) {
        showToast(`Removed ${product.name}`, 'Undo', () => {
          setCart((prev) => ({
            ...prev,
            [productId]: (prev[productId] || 0) + removedQty,
          }));
        });
      }
    },
    [cart, showToast]
  );

  const handleToggleWishlist = useCallback(
    (product: Product) => {
      const alreadySaved = wishlist.includes(product.id);
      setWishlist((prev) =>
        alreadySaved ? prev.filter((id) => id !== product.id) : [...prev, product.id]
      );
      showToast(
        alreadySaved ? `Removed ${product.name} from saved` : `Saved ${product.name}`,
        alreadySaved ? undefined : 'View saved',
        alreadySaved
          ? undefined
          : () => {
              setActiveFilter('saved');
              document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
            }
      );
    },
    [wishlist, showToast]
  );

  const handleSubmitReview = useCallback(
    (entry: { author: string; candleName?: string; text: string }) => {
      const nextReview: ReviewEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        author: entry.author,
        candleName: entry.candleName,
        text: entry.text,
        createdAt: new Date().toISOString(),
      };
      setReviews((prev) => [...prev, nextReview]);
      showToast('Thank you for sharing your note');
    },
    [showToast]
  );

  const handleDeleteReview = useCallback(
    (reviewId: string) => {
      setReviews((prev) => prev.filter((item) => item.id !== reviewId));
      showToast('Note removed');
    },
    [showToast]
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Hero
        isLit={isHeroLit}
        bagCount={totalItems}
        bagBump={bagBump}
        headerBagRef={headerBagRef}
        onToggleLight={() => setIsHeroLit((prev) => !prev)}
        onOpenBag={() => openBag('bag')}
      />

      <main className="flex-1">
        <OriginSection />
        <CollectionSection
          products={PRODUCTS}
          cart={cart}
          wishlist={wishlist}
          activeFilter={activeFilter}
          searchInputRef={searchInputRef}
          onFilterChange={setActiveFilter}
          onToggleWishlist={handleToggleWishlist}
          onOpenStory={(product) => setStoryProduct(product)}
          onAddToBag={handleAddToBag}
        />
        <PromiseSection
          reviews={reviews}
          onOpenReview={() => setIsReviewOpen(true)}
          onDeleteReview={handleDeleteReview}
        />
      </main>

      <Footer onOpenBag={() => openBag('bag')} onOpenOrders={() => openBag('history')} />

      {/* Subtle Toast Feedback */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />

      {/* Mobile-only Floating Bag Pill (desktop uses header Bag button) */}
      <button
        ref={floatingBagRef}
        type="button"
        onClick={() => openBag('bag')}
        className={`no-print md:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-surface-dusk/90 backdrop-blur-md border border-rose/50 px-5 py-3 text-on-surface-dusk shadow-xl hover:bg-plum transition-colors duration-150 ${
          bagBump ? 'bag-bump' : ''
        }`}
      >
        <ShoppingBag className="w-[18px] h-[18px] text-flame" aria-hidden="true" />
        <span className="font-label text-[15px] font-semibold tabular-nums whitespace-nowrap">
          Your bag ({totalItems})
        </span>
      </button>

      {/* Modals */}
      <StoryModal
        product={storyProduct}
        products={PRODUCTS}
        wishlist={wishlist}
        onClose={() => setStoryProduct(null)}
        onSelectProduct={(product) => setStoryProduct(product)}
        onToggleWishlist={handleToggleWishlist}
        onShareProduct={(msg) => showToast(msg)}
        onAddToBag={handleAddToBag}
      />

      <BagModal
        isOpen={isBagOpen}
        initialStep={bagInitialStep}
        cart={cart}
        products={PRODUCTS}
        onClose={() => setIsBagOpen(false)}
        onChangeQty={handleChangeQty}
        onRemoveItem={handleRemoveItem}
        onQuickAdd={handleQuickAdd}
        onReorder={handleReorder}
        onClearCart={() => setCart({})}
      />

      <ReviewModal
        isOpen={isReviewOpen}
        products={PRODUCTS}
        onClose={() => setIsReviewOpen(false)}
        onSubmitReview={handleSubmitReview}
      />
    </div>
  );
}

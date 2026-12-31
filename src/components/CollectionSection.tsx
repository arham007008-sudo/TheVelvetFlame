import { type RefObject, useMemo, useState } from 'react';
import { ArrowUpDown, Heart, Search, X } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  type Product,
  type ProductCategory,
  formatPKR,
} from '../data/products';
import { CandleImage } from './CandleImage';

export type CollectionFilter = ProductCategory | 'saved';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface CollectionSectionProps {
  products: Product[];
  cart: Record<string, number>;
  wishlist: string[];
  activeFilter: CollectionFilter;
  searchInputRef?: RefObject<HTMLInputElement | null>;
  onFilterChange: (filter: CollectionFilter) => void;
  onToggleWishlist: (product: Product) => void;
  onOpenStory: (product: Product) => void;
  onAddToBag: (product: Product, sourceEl: HTMLElement | null) => void;
}

export function CollectionSection({
  products,
  cart,
  wishlist,
  activeFilter,
  searchInputRef,
  onFilterChange,
  onToggleWishlist,
  onOpenStory,
  onAddToBag,
}: CollectionSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesFilter =
        activeFilter === 'all'
          ? true
          : activeFilter === 'saved'
            ? wishlist.includes(p.id)
            : p.category === activeFilter;
      if (!matchesFilter) return false;
      if (!trimmed) return true;
      return (
        p.name.toLowerCase().includes(trimmed) ||
        p.note.toLowerCase().includes(trimmed) ||
        p.colour.toLowerCase().includes(trimmed) ||
        p.shape.toLowerCase().includes(trimmed)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, wishlist, activeFilter, query, sortBy]);

  const handleResetFilters = () => {
    onFilterChange('all');
    setQuery('');
    setSortBy('featured');
  };

  return (
    <section
      id="collection"
      className="bg-surface-blush text-on-surface-blush py-14 sm:py-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-8 sm:mb-10 flex flex-col gap-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <span className="font-label text-[13px] font-semibold tracking-[0.1px] text-plum">
                The Collection
              </span>
              <h2 className="font-headline text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.15] tracking-[-0.25px] font-medium text-on-surface-blush mt-1">
                Choose your{' '}
                <span className="font-script text-[38px] sm:text-[44px] lg:text-[48px] text-plum font-normal">
                  glow
                </span>
              </h2>
            </div>

            {/* Interactive category & saved filter controls */}
            <div
              role="group"
              aria-label="Filter candles by style"
              className="flex items-center gap-1.5 flex-wrap"
            >
              {CATEGORY_OPTIONS.map((option) => {
                const count =
                  option.id === 'all'
                    ? products.length
                    : products.filter((p) => p.category === option.id).length;
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onFilterChange(option.id)}
                    className={`rounded-full px-4 py-2 font-label text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-plum text-on-primary shadow-sm'
                        : 'bg-surface-card/75 text-on-surface-blush hover:bg-surface-card border border-outline-soft/70'
                    }`}
                  >
                    {option.label}{' '}
                    <span
                      className={`tabular-nums ${
                        isActive ? 'text-on-primary/80' : 'text-muted-ink'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                aria-pressed={activeFilter === 'saved'}
                onClick={() => onFilterChange('saved')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-label text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  activeFilter === 'saved'
                    ? 'bg-plum text-on-primary shadow-sm'
                    : 'bg-surface-card/75 text-on-surface-blush hover:bg-surface-card border border-outline-soft/70'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    activeFilter === 'saved'
                      ? 'fill-on-primary text-on-primary'
                      : wishlist.length > 0
                        ? 'fill-rose text-rose'
                        : 'text-muted-ink'
                  }`}
                  aria-hidden="true"
                />
                Saved{' '}
                <span
                  className={`tabular-nums ${
                    activeFilter === 'saved' ? 'text-on-primary/80' : 'text-muted-ink'
                  }`}
                >
                  ({wishlist.length})
                </span>
              </button>
            </div>
          </div>

          {/* Search & Sort toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-outline-soft/60">
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="w-4 h-4 text-muted-ink absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search scent, colour, or name..."
                aria-label="Search candles"
                className="w-full rounded-full border border-outline-soft/80 bg-surface-card/85 pl-10 pr-9 py-2 text-[13px] text-on-surface placeholder:text-muted-ink/60 focus:border-plum focus:bg-surface-card focus:outline-none focus:ring-1 focus:ring-plum"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-muted-ink hover:text-plum hover:bg-primary-soft transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-body text-[13px] text-muted-ink tabular-nums">
                Showing {filteredProducts.length} of {products.length}
              </span>
              <label className="relative inline-flex items-center gap-1.5 rounded-full border border-outline-soft/80 bg-surface-card/85 px-3.5 py-2 text-[13px] text-on-surface focus-within:border-plum focus-within:ring-1 focus-within:ring-plum">
                <ArrowUpDown className="w-3.5 h-3.5 text-plum shrink-0" aria-hidden="true" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort candles"
                  className="bg-transparent font-label text-[13px] font-semibold text-on-surface focus:outline-none pr-1 cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to high</option>
                  <option value="price-desc">Price: High to low</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        {/* 4-column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-[24px] bg-surface-card/85 border border-outline-soft p-10 text-center flex flex-col items-center gap-3">
            <p className="font-headline text-[22px] font-medium text-on-surface">
              {activeFilter === 'saved'
                ? 'No saved candles yet'
                : 'No candles match your search'}
            </p>
            <p className="font-body text-[14px] text-muted-ink max-w-[38ch]">
              {activeFilter === 'saved'
                ? 'Tap the heart on any candle to shortlist favourites for gifts or your next order.'
                : 'Try searching a different scent note like lavender, rose, or mint, or view the full collection.'}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-1 rounded-full bg-plum px-6 py-2.5 font-label text-[13px] font-semibold text-on-primary hover:bg-plum/90 transition-colors"
            >
              Show all candles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {filteredProducts.map((product) => {
              const qtyInBag = cart[product.id] || 0;
              const isSaved = wishlist.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-[24px] bg-surface-card p-4 text-on-surface-card shadow-sm border border-outline-soft/60 h-full transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="relative mb-4">
                      <button
                        type="button"
                        onClick={() => onOpenStory(product)}
                        aria-label={`Read the story of ${product.name}`}
                        className="block w-full overflow-hidden rounded-[16px] bg-surface text-left"
                      >
                        <CandleImage
                          src={product.image}
                          alt={`${product.name} handcrafted candle`}
                          fallbackLabel={product.name}
                          className="w-full aspect-[4/5] object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product)}
                        aria-pressed={isSaved}
                        aria-label={
                          isSaved
                            ? `Remove ${product.name} from saved`
                            : `Save ${product.name}`
                        }
                        className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center shadow-sm transition-colors duration-150 ${
                          isSaved
                            ? 'bg-surface-card text-plum'
                            : 'bg-surface-card/80 text-muted-ink hover:text-plum hover:bg-surface-card'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${isSaved ? 'fill-plum text-plum' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="mb-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-headline text-[20px] leading-[26px] font-medium text-on-surface-card">
                          {product.name}
                        </h3>
                        <span className="font-label text-[15px] leading-[20px] font-semibold text-gold tabular-nums shrink-0">
                          {formatPKR(product.price)}
                        </span>
                      </div>
                      <p className="font-body text-[13px] leading-[19px] text-muted-ink mt-1 line-clamp-2">
                        {product.note}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenStory(product)}
                      className="rounded-full bg-primary-soft border border-outline-soft px-3 py-2.5 text-on-primary-soft hover:bg-outline-soft/40 transition-colors duration-150 whitespace-nowrap"
                    >
                      <span className="font-label text-[13px] font-semibold">Its story</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => onAddToBag(product, e.currentTarget)}
                      className="rounded-full bg-plum px-3 py-2.5 text-on-primary hover:bg-plum/90 transition-colors duration-150 whitespace-nowrap"
                    >
                      <span className="font-label text-[13px] font-semibold tabular-nums">
                        {qtyInBag > 0 ? `Add (${qtyInBag})` : 'Add to bag'}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

import { type FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../data/products';

interface ReviewModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onSubmitReview: (entry: { author: string; candleName?: string; text: string }) => void;
}

export function ReviewModal({ isOpen, products, onClose, onSubmitReview }: ReviewModalProps) {
  const [author, setAuthor] = useState('');
  const [candleName, setCandleName] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) {
      setError('Please share a short note about your candle before posting.');
      return;
    }
    onSubmitReview({
      author: author.trim() || 'A candle lover',
      candleName: candleName || undefined,
      text: trimmedText,
    });
    setAuthor('');
    setCandleName('');
    setText('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-dusk/75 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-enter relative w-full max-w-md bg-surface text-on-surface rounded-[32px] border border-outline-soft shadow-2xl p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close review form"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-blush text-on-surface-blush flex items-center justify-center hover:bg-outline-soft/50 transition-colors duration-150"
        >
          <X className="w-4 h-4" />
        </button>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="pr-8">
            <h3
              id="review-modal-title"
              className="font-headline text-[26px] leading-[32px] font-medium text-on-surface"
            >
              Share your words
            </h3>
            <p className="font-body text-[13px] leading-[20px] text-muted-ink mt-1">
              Tell us which candle you lit and how it made your room feel.
            </p>
          </div>

          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className="rounded-[16px] border border-outline-soft bg-surface-card px-4 py-2.5 text-[15px] text-on-surface placeholder:text-muted-ink/55 focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum"
          />

          <select
            value={candleName}
            onChange={(e) => setCandleName(e.target.value)}
            aria-label="Candle you lit (optional)"
            className="rounded-[16px] border border-outline-soft bg-surface-card px-4 py-2.5 text-[15px] text-on-surface focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum"
          >
            <option value="">Which candle did you light? (optional)</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>

          <textarea
            rows={3}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError('');
            }}
            placeholder="Your note..."
            aria-label="Your review note"
            className="rounded-[16px] border border-outline-soft bg-surface-card px-4 py-2.5 text-[15px] text-on-surface placeholder:text-muted-ink/55 focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum resize-none"
          />

          {error && <p className="font-body text-[13px] text-plum">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-plum px-6 py-3 text-on-primary hover:bg-plum/90 transition-colors duration-150"
          >
            <span className="font-label text-[15px] font-semibold">Post note</span>
          </button>
        </form>
      </div>
    </div>
  );
}

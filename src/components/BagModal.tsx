import { useEffect, useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Copy,
  Check,
  ExternalLink,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  Truck,
  Gift,
  ShieldCheck,
  Printer,
  History,
  RotateCcw,
} from 'lucide-react';
import {
  type Product,
  type ShippingMethod,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  formatPKR,
  getEstimatedDeliveryRange,
} from '../data/products';
import { CandleImage } from './CandleImage';
import {
  PaymentMethodPicker,
  type PaymentDetails,
  type PaymentMethod,
} from './PaymentMethodPicker';

export type BagModalInitialStep = 'bag' | 'history';
type CheckoutStep = 'bag' | 'checkout' | 'receipt' | 'history';

const FREE_STANDARD_THRESHOLD = 5000;
const STANDARD_FEE = 250;
const EXPRESS_FEE = 450;

const PAKISTAN_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Abbottabad',
];

const LAST_ORDER_KEY = 'velvet-flame-last-order';
const ORDERS_HISTORY_KEY = 'velvet-flame-orders';
const CUSTOMER_INFO_KEY = 'velvet-flame-customer';

interface SavedCustomerInfo {
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
}

interface PlacedOrder {
  orderId: string;
  createdAt: string;
  estimatedDelivery?: string;
  items: { productId: string; name: string; price: number; qty: number; image: string }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  shippingMethod: ShippingMethod;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  giftNote: string;
  paymentMethod: PaymentMethod;
  paymentDetails: PaymentDetails;
}

interface BagModalProps {
  isOpen: boolean;
  initialStep?: BagModalInitialStep;
  cart: Record<string, number>;
  products: Product[];
  onClose: () => void;
  onChangeQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onQuickAdd: (productId: string) => void;
  onReorder: (items: { productId: string; qty: number }[]) => void;
  onClearCart?: () => void;
}

function loadSavedCustomer(): SavedCustomerInfo {
  try {
    const raw = window.localStorage.getItem(CUSTOMER_INFO_KEY);
    if (!raw) return { customerName: '', phone: '', email: '', city: '', address: '' };
    const parsed = JSON.parse(raw) as Partial<SavedCustomerInfo>;
    return {
      customerName: typeof parsed.customerName === 'string' ? parsed.customerName : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      city: typeof parsed.city === 'string' ? parsed.city : '',
      address: typeof parsed.address === 'string' ? parsed.address : '',
    };
  } catch {
    return { customerName: '', phone: '', email: '', city: '', address: '' };
  }
}

function loadOrderHistory(): PlacedOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is PlacedOrder =>
            Boolean(item) && typeof item.orderId === 'string' && Array.isArray(item.items)
        );
      }
    }
    const legacy = window.localStorage.getItem(LAST_ORDER_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy) as PlacedOrder;
      if (parsed && typeof parsed.orderId === 'string') return [parsed];
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

function generateOrderId(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `VF-${yy}${mm}-${rand}`;
}

export function BagModal({
  isOpen,
  initialStep = 'bag',
  cart,
  products,
  onClose,
  onChangeQty,
  onRemoveItem,
  onQuickAdd,
  onReorder,
  onClearCart,
}: BagModalProps) {
  const savedCustomer = loadSavedCustomer();
  const [step, setStep] = useState<CheckoutStep>(initialStep);
  const [customerName, setCustomerName] = useState(savedCustomer.customerName);
  const [phone, setPhone] = useState(savedCustomer.phone);
  const [email, setEmail] = useState(savedCustomer.email);
  const [city, setCity] = useState(savedCustomer.city);
  const [address, setAddress] = useState(savedCustomer.address);
  const [giftNote, setGiftNote] = useState('');
  const [showGiftNote, setShowGiftNote] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('JazzCash');
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({
    walletNumber: '',
    transactionId: '',
    senderBank: '',
    codConfirmed: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderHistory, setOrderHistory] = useState<PlacedOrder[]>(() => loadOrderHistory());
  const [activeOrder, setActiveOrder] = useState<PlacedOrder | null>(() => loadOrderHistory()[0] || null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const payload: SavedCustomerInfo = { customerName, phone, email, city, address };
      window.localStorage.setItem(CUSTOMER_INFO_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [customerName, phone, email, city, address]);

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
      setErrors({});
      setCopied(false);
    }
  }, [isOpen, initialStep]);

  useEffect(() => {
    if (!isOpen) return;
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

  const entries = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = products.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter((item): item is { product: Product; qty: number } => item !== null);

  const subtotal = entries.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const qualifiesFreeStandard = subtotal >= FREE_STANDARD_THRESHOLD;
  const standardCost = qualifiesFreeStandard ? 0 : STANDARD_FEE;
  const shippingFee = shippingMethod === 'express' ? EXPRESS_FEE : standardCost;
  const grandTotal = subtotal + shippingFee;
  const amountForFreeShipping = Math.max(0, FREE_STANDARD_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_STANDARD_THRESHOLD) * 100);

  const standardEta = getEstimatedDeliveryRange('standard');
  const expressEta = getEstimatedDeliveryRange('express');

  const suggestions = products
    .filter((p) => !cart[p.id])
    .sort((a, b) => {
      if (!qualifiesFreeStandard) {
        const aMeets = a.price >= amountForFreeShipping ? 0 : 1;
        const bMeets = b.price >= amountForFreeShipping ? 0 : 1;
        if (aMeets !== bMeets) return aMeets - bMeets;
        return a.price - b.price;
      }
      return a.price - b.price;
    })
    .slice(0, 2);

  const updatePaymentDetails = (patch: Partial<PaymentDetails>) => {
    setPaymentDetails((prev) => ({ ...prev, ...patch }));
    if (errors.payment) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.payment;
        return next;
      });
    }
  };

  const handlePlaceOrder = () => {
    const nextErrors: Record<string, string> = {};
    if (!customerName.trim()) nextErrors.customerName = 'Please enter your full name.';
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid mobile number (e.g. 0300 1234567).';
    }
    if (!city.trim()) nextErrors.city = 'Please choose or enter your city.';
    if (!address.trim()) nextErrors.address = 'Please enter your delivery address.';
    if (paymentMethod === 'Cash on Delivery' && !paymentDetails.codConfirmed) {
      nextErrors.payment = 'Please confirm your availability for Cash on Delivery.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const order: PlacedOrder = {
      orderId: generateOrderId(),
      createdAt: new Date().toLocaleString('en-PK', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      estimatedDelivery: shippingMethod === 'express' ? expressEta : standardEta,
      items: entries.map(({ product, qty }) => ({
        productId: product.id,
        name: product.name,
        price: product.price,
        qty,
        image: product.image,
      })),
      subtotal,
      shippingFee,
      total: grandTotal,
      shippingMethod,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      address: address.trim(),
      giftNote: giftNote.trim(),
      paymentMethod,
      paymentDetails: { ...paymentDetails },
    };

    const nextHistory = [order, ...orderHistory].slice(0, 15);
    setOrderHistory(nextHistory);
    setActiveOrder(order);

    try {
      window.localStorage.setItem(ORDERS_HISTORY_KEY, JSON.stringify(nextHistory));
      window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }

    setErrors({});
    setStep('receipt');
  };

  const buildOrderMessage = (order: PlacedOrder) => {
    const itemLines = order.items.map(
      (item) => `- ${item.qty}x ${item.name} (${formatPKR(item.price * item.qty)})`
    );

    const paymentExtras: string[] = [];
    if (
      (order.paymentMethod === 'JazzCash' || order.paymentMethod === 'Easypaisa') &&
      order.paymentDetails.walletNumber.trim()
    ) {
      paymentExtras.push(`Sender No: ${order.paymentDetails.walletNumber.trim()}`);
    }
    if (
      (order.paymentMethod === 'JazzCash' || order.paymentMethod === 'Easypaisa') &&
      order.paymentDetails.transactionId.trim()
    ) {
      paymentExtras.push(`TID: ${order.paymentDetails.transactionId.trim()}`);
    }
    if (order.paymentMethod === 'Bank Transfer' && order.paymentDetails.senderBank.trim()) {
      paymentExtras.push(`Sender Bank: ${order.paymentDetails.senderBank.trim()}`);
    }

    return [
      `Assalam-o-Alaikum The Velvet Flame by ain!`,
      `Order ID: ${order.orderId}`,
      ``,
      `Items:`,
      ...itemLines,
      ``,
      `Subtotal: ${formatPKR(order.subtotal)}`,
      `Delivery (${order.shippingMethod === 'express' ? 'Express 1-2 days' : 'Standard 3-5 days'}): ${
        order.shippingFee === 0 ? 'Free' : formatPKR(order.shippingFee)
      }`,
      ...(order.estimatedDelivery ? [`Est. delivery: ${order.estimatedDelivery}`] : []),
      `Total: ${formatPKR(order.total)}`,
      ``,
      `Payment: ${order.paymentMethod}`,
      ...paymentExtras,
      ``,
      `Customer: ${order.customerName}`,
      `Phone: ${order.phone}`,
      ...(order.email ? [`Email: ${order.email}`] : []),
      `Address: ${order.address}, ${order.city}`,
      ...(order.giftNote ? [`Gift note: ${order.giftNote}`] : []),
    ].join('\n');
  };

  const handleCopyReceipt = async () => {
    if (!activeOrder) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage(activeOrder));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDoneAndClear = () => {
    onClearCart?.();
    onClose();
  };

  const handleReorderClick = (order: PlacedOrder) => {
    onReorder(order.items.map((i) => ({ productId: i.productId, qty: i.qty })));
    setStep('bag');
  };

  const getPaymentStatusText = (order: PlacedOrder) => {
    if (order.paymentMethod === 'Cash on Delivery') return 'Pay on arrival';
    if (
      (order.paymentMethod === 'JazzCash' || order.paymentMethod === 'Easypaisa') &&
      order.paymentDetails.transactionId.trim()
    ) {
      return `TID submitted · Awaiting verification`;
    }
    if (order.paymentMethod === 'Bank Transfer') {
      return 'Account details via WhatsApp';
    }
    return 'Awaiting payment confirmation';
  };

  const isDrawer = step === 'bag' || step === 'history';
  const stepIndex = step === 'bag' ? 0 : step === 'checkout' ? 1 : 2;

  return (
    <div
      className={
        isDrawer
          ? 'fixed inset-0 z-50 flex justify-end bg-surface-dusk/65 backdrop-blur-sm'
          : 'fixed inset-0 z-50 bg-surface text-on-surface overflow-y-auto'
      }
      onClick={isDrawer ? onClose : undefined}
      role="presentation"
    >
      {!isDrawer && (
        <header className="no-print sticky top-0 z-10 bg-surface-dusk text-on-surface-dusk border-b border-rose/15">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-muted-dusk hover:text-rose transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Return to shop
              </button>
              <span className="hidden sm:inline text-rose/30" aria-hidden="true">
                |
              </span>
              <span className="hidden sm:inline font-display text-[18px] font-medium text-on-surface-dusk whitespace-nowrap truncate">
                The Velvet Flame <span className="font-script text-[20px] text-rose font-normal">by ain</span>
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout"
              className="w-9 h-9 rounded-full border border-rose/30 text-on-surface-dusk flex items-center justify-center hover:bg-rose/15 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>
      )}

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-modal-title"
        onClick={(e) => e.stopPropagation()}
        className={
          isDrawer
            ? 'drawer-enter relative w-full max-w-md h-full bg-surface text-on-surface border-l border-outline-soft shadow-2xl p-5 sm:p-6 overflow-y-auto'
            : `mx-auto w-full ${step === 'checkout' ? 'max-w-5xl' : 'max-w-2xl'} px-5 sm:px-8 py-8 sm:py-12`
        }
      >
        {isDrawer && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="no-print absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-blush text-on-surface-blush flex items-center justify-center hover:bg-outline-soft/50 transition-colors duration-150"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Stepper Header */}
        {step !== 'history' && (
          <div className="no-print pr-10 mb-5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-label text-[12px] font-semibold">
              {(['Bag', 'Checkout & Payment', 'Receipt'] as const).map((label, idx) => {
                const active = idx === stepIndex;
                const completed = idx < stepIndex;
                return (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className={`whitespace-nowrap transition-colors ${
                        active
                          ? 'text-plum'
                          : completed
                            ? 'text-on-surface'
                            : 'text-muted-ink/55'
                      }`}
                    >
                      {idx + 1}. {label}
                    </span>
                    {idx < 2 && (
                      <span className="text-outline-soft" aria-hidden="true">
                        /
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP: ORDER HISTORY */}
        {step === 'history' && (
          <div className="flex flex-col gap-5">
            <div className="pr-10">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-muted-ink hover:text-plum transition-colors mb-2"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to bag
              </button>
              <h3
                id="bag-modal-title"
                className="font-headline text-[26px] leading-[32px] font-medium text-on-surface"
              >
                Order history
              </h3>
            </div>

            {orderHistory.length === 0 ? (
              <div className="rounded-[24px] bg-surface-blush p-7 text-center">
                <p className="font-body text-[15px] leading-[24px] text-muted-ink">
                  No orders saved on this device yet. Your receipts will appear here after placing
                  an order.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {orderHistory.map((order) => (
                  <div
                    key={order.orderId}
                    className="rounded-[20px] bg-surface-card border border-outline-soft p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-label text-[14px] font-semibold text-plum tabular-nums">
                          {order.orderId}
                        </p>
                        <p className="font-body text-[12px] text-muted-ink mt-0.5">
                          {order.createdAt} &middot; {order.paymentMethod}
                        </p>
                      </div>
                      <span className="font-headline text-[18px] font-medium text-gold tabular-nums shrink-0">
                        {formatPKR(order.total)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {order.items.map((item) => (
                        <div
                          key={`${order.orderId}-${item.productId}`}
                          className="flex items-center gap-2 rounded-[10px] bg-surface border border-outline-soft/70 pr-2.5 overflow-hidden shrink-0"
                        >
                          <CandleImage
                            src={item.image}
                            alt={item.name}
                            fallbackLabel={item.name}
                            className="w-8 h-9 object-cover"
                          />
                          <span className="font-body text-[12px] text-on-surface whitespace-nowrap">
                            {item.qty}x {item.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveOrder(order);
                          setStep('receipt');
                        }}
                        className="rounded-full border border-outline-soft bg-surface px-3 py-2 font-label text-[12px] font-semibold text-on-surface hover:bg-primary-soft/40 transition-colors"
                      >
                        View receipt
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReorderClick(order)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-plum px-3 py-2 font-label text-[12px] font-semibold text-on-primary hover:bg-plum/90 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        Reorder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 1: BAG */}
        {step === 'bag' && (
          <div className="flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-4">
              <h3
                id="bag-modal-title"
                className="font-headline text-[26px] leading-[32px] font-medium text-on-surface"
              >
                Your candle bag
              </h3>
              {orderHistory.length > 0 && (
                <button
                  type="button"
                  onClick={() => setStep('history')}
                  className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-plum hover:underline whitespace-nowrap shrink-0"
                >
                  <History className="w-3.5 h-3.5" aria-hidden="true" />
                  Orders ({orderHistory.length})
                </button>
              )}
            </div>

            {entries.length === 0 ? (
              <div className="rounded-[24px] bg-surface-blush p-7 text-center flex flex-col items-center gap-2">
                <p className="font-body text-[15px] leading-[24px] text-muted-ink max-w-[34ch]">
                  Your bag is waiting for a warm light. Choose a candle from the collection to
                  begin.
                </p>
              </div>
            ) : (
              <>
                {/* Free shipping progress bar */}
                <div className="rounded-[18px] bg-primary-soft/60 border border-outline-soft/70 p-3.5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="inline-flex items-center gap-1.5 font-body text-on-surface">
                      <Truck className="w-4 h-4 text-plum shrink-0" aria-hidden="true" />
                      {qualifiesFreeStandard ? (
                        <span>
                          You&rsquo;ve unlocked{' '}
                          <strong className="font-semibold text-plum">free standard delivery</strong>
                        </span>
                      ) : (
                        <span>
                          Add{' '}
                          <strong className="font-semibold text-plum tabular-nums">
                            {formatPKR(amountForFreeShipping)}
                          </strong>{' '}
                          more for free standard delivery
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-surface-card overflow-hidden">
                    <div
                      className="h-full rounded-full bg-plum transition-all duration-300"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>

                {/* Bag items */}
                <div className="flex flex-col gap-2.5">
                  {entries.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-[20px] bg-surface-card border border-outline-soft p-2.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <CandleImage
                          src={product.image}
                          alt={product.name}
                          fallbackLabel={product.name}
                          className="w-14 h-16 rounded-[12px] object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-label text-[15px] font-semibold text-on-surface truncate">
                            {product.name}
                          </p>
                          <p className="font-body text-[13px] text-muted-ink tabular-nums">
                            {formatPKR(product.price)} each
                          </p>
                          <p className="font-label text-[13px] font-semibold text-gold tabular-nums mt-0.5">
                            {formatPKR(product.price * qty)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onChangeQty(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-8 h-8 rounded-full bg-surface-blush text-on-surface-blush flex items-center justify-center hover:bg-outline-soft/50 transition-colors duration-150"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-label text-[13px] font-semibold w-6 text-center tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onChangeQty(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-8 h-8 rounded-full bg-surface-blush text-on-surface-blush flex items-center justify-center hover:bg-outline-soft/50 transition-colors duration-150"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name} from bag`}
                          className="w-8 h-8 rounded-full text-muted-ink hover:text-plum hover:bg-primary-soft flex items-center justify-center transition-colors duration-150 ml-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Optional Gift Note */}
                <div>
                  {!showGiftNote && !giftNote ? (
                    <button
                      type="button"
                      onClick={() => setShowGiftNote(true)}
                      className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-plum hover:underline"
                    >
                      <Gift className="w-4 h-4" aria-hidden="true" />
                      Add a gift note (free)
                    </button>
                  ) : (
                    <label className="flex flex-col gap-1">
                      <span className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-on-surface">
                        <Gift className="w-4 h-4 text-plum" aria-hidden="true" />
                        Gift note (optional)
                      </span>
                      <textarea
                        rows={2}
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        placeholder="Write a message to include with your candles..."
                        className="rounded-[14px] border border-outline-soft bg-surface-card px-3.5 py-2 text-[14px] text-on-surface placeholder:text-muted-ink/50 focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum resize-none"
                      />
                    </label>
                  )}
                </div>

                {/* Quick-add suggestions */}
                {suggestions.length > 0 && (
                  <div className="pt-3 border-t border-outline-soft/70 flex flex-col gap-2">
                    <span className="font-label text-[12px] font-semibold text-muted-ink">
                      {qualifiesFreeStandard ? 'Pair it with' : 'Add one to reach free delivery'}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {suggestions.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 rounded-[14px] bg-surface-card border border-outline-soft/80 p-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <CandleImage
                              src={item.image}
                              alt={item.name}
                              fallbackLabel={item.name}
                              className="w-10 h-11 rounded-[8px] object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-label text-[12px] font-semibold text-on-surface truncate">
                                {item.name}
                              </p>
                              <p className="font-body text-[12px] text-gold tabular-nums">
                                {formatPKR(item.price)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item.id)}
                            aria-label={`Add ${item.name} to bag`}
                            className="rounded-full bg-primary-soft border border-outline-soft px-3 py-1.5 font-label text-[12px] font-semibold text-on-primary-soft hover:bg-plum hover:text-on-primary hover:border-plum transition-colors whitespace-nowrap shrink-0"
                          >
                            + Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bag Subtotal Summary */}
                <div className="pt-4 border-t border-outline-soft flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="font-body text-muted-ink">Subtotal</span>
                    <span className="font-label font-semibold text-on-surface tabular-nums">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="font-body text-muted-ink">Standard delivery</span>
                    <span className="font-label font-semibold text-on-surface tabular-nums">
                      {standardCost === 0 ? 'Free' : formatPKR(standardCost)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-outline-soft/60">
                    <span className="font-headline text-[20px] font-medium text-on-surface">
                      Estimated total
                    </span>
                    <span className="font-headline text-[20px] font-medium text-gold tabular-nums">
                      {formatPKR(subtotal + standardCost)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="mt-2 w-full rounded-full bg-plum px-6 py-3.5 text-on-primary hover:bg-plum/90 transition-colors duration-150"
                  >
                    <span className="font-label text-[15px] font-semibold">
                      Proceed to checkout
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* STEP 2: CHECKOUT & PAYMENT */}
        {step === 'checkout' && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-muted-ink hover:text-plum transition-colors duration-150"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to bag
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Contact, Delivery, Payment */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                {/* Contact & Delivery */}
                <section className="flex flex-col gap-3">
                  <h3
                    id="bag-modal-title"
                    className="font-headline text-[19px] font-medium text-on-surface"
                  >
                    Contact &amp; delivery
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1 sm:col-span-2">
                      <span className="font-label text-[12px] font-semibold text-on-surface">
                        Full name *
                      </span>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName)
                            setErrors((prev) => ({ ...prev, customerName: '' }));
                        }}
                        placeholder="Ayesha Khan"
                        className={`rounded-[14px] border bg-surface-card px-3.5 py-2.5 text-[14px] text-on-surface placeholder:text-muted-ink/50 focus:outline-none focus:ring-1 ${
                          errors.customerName
                            ? 'border-plum focus:border-plum focus:ring-plum'
                            : 'border-outline-soft focus:border-plum focus:ring-plum'
                        }`}
                      />
                      {errors.customerName && (
                        <span className="font-body text-[12px] text-plum">
                          {errors.customerName}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="font-label text-[12px] font-semibold text-on-surface">
                        Mobile number *
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        placeholder="0300 1234567"
                        className={`rounded-[14px] border bg-surface-card px-3.5 py-2.5 text-[14px] text-on-surface placeholder:text-muted-ink/50 tabular-nums focus:outline-none focus:ring-1 ${
                          errors.phone
                            ? 'border-plum focus:border-plum focus:ring-plum'
                            : 'border-outline-soft focus:border-plum focus:ring-plum'
                        }`}
                      />
                      {errors.phone && (
                        <span className="font-body text-[12px] text-plum">{errors.phone}</span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="font-label text-[12px] font-semibold text-on-surface">
                        Email (optional)
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="For order copy"
                        className="rounded-[14px] border border-outline-soft bg-surface-card px-3.5 py-2.5 text-[14px] text-on-surface placeholder:text-muted-ink/50 focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum"
                      />
                    </label>

                    <label className="flex flex-col gap-1 sm:col-span-2">
                      <span className="font-label text-[12px] font-semibold text-on-surface">
                        City *
                      </span>
                      <input
                        list="pakistan-cities"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city) setErrors((prev) => ({ ...prev, city: '' }));
                        }}
                        placeholder="Select or type city"
                        className={`rounded-[14px] border bg-surface-card px-3.5 py-2.5 text-[14px] text-on-surface placeholder:text-muted-ink/50 focus:outline-none focus:ring-1 ${
                          errors.city
                            ? 'border-plum focus:border-plum focus:ring-plum'
                            : 'border-outline-soft focus:border-plum focus:ring-plum'
                        }`}
                      />
                      <datalist id="pakistan-cities">
                        {PAKISTAN_CITIES.map((c) => (
                          <option key={c} value={c} />
                        ))}
                      </datalist>
                      {errors.city && (
                        <span className="font-body text-[12px] text-plum">{errors.city}</span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1 sm:col-span-2">
                      <span className="font-label text-[12px] font-semibold text-on-surface">
                        Street address *
                      </span>
                      <textarea
                        rows={2}
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (errors.address) setErrors((prev) => ({ ...prev, address: '' }));
                        }}
                        placeholder="House / apartment, street, sector or block"
                        className={`rounded-[14px] border bg-surface-card px-3.5 py-2.5 text-[14px] text-on-surface placeholder:text-muted-ink/50 focus:outline-none focus:ring-1 resize-none ${
                          errors.address
                            ? 'border-plum focus:border-plum focus:ring-plum'
                            : 'border-outline-soft focus:border-plum focus:ring-plum'
                        }`}
                      />
                      {errors.address && (
                        <span className="font-body text-[12px] text-plum">{errors.address}</span>
                      )}
                    </label>
                  </div>
                </section>

                {/* Delivery Method */}
                <section className="flex flex-col gap-3">
                  <span className="font-headline text-[19px] font-medium text-on-surface">
                    Delivery option
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label
                      className={`flex items-start justify-between gap-2 rounded-[16px] border p-3.5 cursor-pointer transition-colors duration-150 ${
                        shippingMethod === 'standard'
                          ? 'border-plum bg-primary-soft/40'
                          : 'border-outline-soft bg-surface-card hover:bg-primary-soft/15'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="shipping-method"
                          checked={shippingMethod === 'standard'}
                          onChange={() => setShippingMethod('standard')}
                          className="accent-plum w-4 h-4 mt-0.5 shrink-0"
                        />
                        <div>
                          <p className="font-label text-[13px] font-semibold text-on-surface">
                            Standard
                          </p>
                          <p className="font-body text-[12px] text-muted-ink tabular-nums">
                            Est. {standardEta}
                          </p>
                        </div>
                      </div>
                      <span className="font-label text-[13px] font-semibold text-gold tabular-nums whitespace-nowrap">
                        {standardCost === 0 ? 'Free' : formatPKR(standardCost)}
                      </span>
                    </label>

                    <label
                      className={`flex items-start justify-between gap-2 rounded-[16px] border p-3.5 cursor-pointer transition-colors duration-150 ${
                        shippingMethod === 'express'
                          ? 'border-plum bg-primary-soft/40'
                          : 'border-outline-soft bg-surface-card hover:bg-primary-soft/15'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="shipping-method"
                          checked={shippingMethod === 'express'}
                          onChange={() => setShippingMethod('express')}
                          className="accent-plum w-4 h-4 mt-0.5 shrink-0"
                        />
                        <div>
                          <p className="font-label text-[13px] font-semibold text-on-surface">
                            Express
                          </p>
                          <p className="font-body text-[12px] text-muted-ink tabular-nums">
                            Est. {expressEta}
                          </p>
                        </div>
                      </div>
                      <span className="font-label text-[13px] font-semibold text-gold tabular-nums whitespace-nowrap">
                        {formatPKR(EXPRESS_FEE)}
                      </span>
                    </label>
                  </div>
                </section>

                {/* Expandable Payment Method Picker */}
                <PaymentMethodPicker
                  selected={paymentMethod}
                  details={paymentDetails}
                  onSelect={(method) => {
                    setPaymentMethod(method);
                    if (errors.payment) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.payment;
                        return next;
                      });
                    }
                  }}
                  onDetailsChange={updatePaymentDetails}
                  error={errors.payment}
                />
              </div>

              {/* Right Column: Live Order Summary */}
              <aside className="lg:col-span-5 rounded-[24px] bg-surface-blush/80 border border-outline-soft p-5 flex flex-col gap-4 lg:sticky lg:top-24">
                <h4 className="font-headline text-[19px] font-medium text-on-surface-blush">
                  Order summary
                </h4>

                <div className="flex flex-col gap-2.5 max-h-52 overflow-y-auto pr-1">
                  {entries.map(({ product, qty }) => (
                    <div key={product.id} className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative shrink-0">
                          <CandleImage
                            src={product.image}
                            alt={product.name}
                            fallbackLabel={product.name}
                            className="w-11 h-12 rounded-[10px] object-cover border border-outline-soft/70"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-label text-[13px] font-semibold text-on-surface truncate">
                            {product.name}
                          </p>
                          <p className="font-body text-[12px] text-muted-ink tabular-nums">
                            Qty {qty}
                          </p>
                        </div>
                      </div>
                      <span className="font-label text-[13px] font-semibold text-gold tabular-nums shrink-0">
                        {formatPKR(product.price * qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-outline-soft/80 flex flex-col gap-2 text-[14px]">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-muted-ink">Subtotal</span>
                    <span className="font-label font-semibold text-on-surface tabular-nums">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-muted-ink">
                      Delivery ({shippingMethod === 'express' ? 'Express' : 'Standard'})
                    </span>
                    <span className="font-label font-semibold text-on-surface tabular-nums">
                      {shippingFee === 0 ? 'Free' : formatPKR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-outline-soft/80">
                    <span className="font-headline text-[19px] font-medium text-on-surface">
                      Total
                    </span>
                    <span className="font-headline text-[21px] font-medium text-gold tabular-nums">
                      {formatPKR(grandTotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="w-full rounded-full bg-plum px-6 py-3.5 text-on-primary shadow-sm hover:bg-plum/90 transition-colors duration-150"
                >
                  <span className="font-label text-[15px] font-semibold tabular-nums">
                    Place order &middot; {formatPKR(grandTotal)}
                  </span>
                </button>

                <div className="flex items-start gap-2 text-[12px] leading-[17px] text-muted-ink">
                  <ShieldCheck className="w-4 h-4 text-plum shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Final confirmation is sent on WhatsApp. Damaged items replaced within 48 hours
                    of delivery.
                  </span>
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* STEP 3: RECEIPT / CONFIRMATION */}
        {step === 'receipt' && activeOrder && (
          <div id="printable-receipt" className="flex flex-col gap-5">
            <div className="text-center pb-4 border-b border-outline-soft flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-full bg-primary-soft flex items-center justify-center mb-1">
                <CheckCircle2 className="w-6 h-6 text-plum" aria-hidden="true" />
              </div>
              <span className="font-label text-[12px] font-semibold tracking-[0.2px] text-plum tabular-nums">
                Order {activeOrder.orderId}
              </span>
              <h3
                id="bag-modal-title"
                className="font-headline text-[26px] leading-[32px] font-medium text-on-surface"
              >
                Ready to confirm on WhatsApp
              </h3>
              <p className="font-body text-[13px] text-muted-ink max-w-[40ch]">
                Send your receipt below to {WHATSAPP_DISPLAY} to finalize your order and dispatch
                time.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {activeOrder.items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between gap-3 rounded-[16px] bg-surface-card border border-outline-soft p-2.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CandleImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="w-12 h-14 rounded-[10px] object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-label text-[13px] font-semibold text-on-surface truncate">
                        {item.name}
                      </p>
                      <p className="font-body text-[12px] text-muted-ink tabular-nums">
                        Qty {item.qty} &middot; {formatPKR(item.price)}
                      </p>
                    </div>
                  </div>
                  <span className="font-label text-[13px] font-semibold text-gold tabular-nums shrink-0">
                    {formatPKR(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-[20px] bg-surface-blush p-4 flex flex-col gap-2.5 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="font-body text-muted-ink">Subtotal</span>
                <span className="font-label font-semibold text-on-surface-blush tabular-nums">
                  {formatPKR(activeOrder.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-muted-ink">
                  Delivery ({activeOrder.shippingMethod === 'express' ? 'Express' : 'Standard'})
                </span>
                <span className="font-label font-semibold text-on-surface-blush tabular-nums">
                  {activeOrder.shippingFee === 0 ? 'Free' : formatPKR(activeOrder.shippingFee)}
                </span>
              </div>
              {activeOrder.estimatedDelivery && (
                <div className="flex items-center justify-between">
                  <span className="font-body text-muted-ink">Estimated delivery</span>
                  <span className="font-label font-semibold text-on-surface-blush tabular-nums">
                    {activeOrder.estimatedDelivery}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-outline-soft">
                <span className="font-label text-[14px] font-semibold text-on-surface-blush">
                  Total
                </span>
                <span className="font-headline text-[20px] font-medium text-gold tabular-nums">
                  {formatPKR(activeOrder.total)}
                </span>
              </div>

              <div className="pt-2 border-t border-outline-soft flex flex-col gap-1 text-muted-ink">
                <p>
                  <strong className="font-semibold text-on-surface-blush">Deliver to:</strong>{' '}
                  {activeOrder.customerName} ({activeOrder.phone})
                </p>
                <p>
                  {activeOrder.address}, {activeOrder.city}
                </p>
                <p>
                  <strong className="font-semibold text-on-surface-blush">Payment:</strong>{' '}
                  {activeOrder.paymentMethod} &middot; {getPaymentStatusText(activeOrder)}
                </p>
                {activeOrder.paymentDetails.transactionId.trim() &&
                  (activeOrder.paymentMethod === 'JazzCash' ||
                    activeOrder.paymentMethod === 'Easypaisa') && (
                    <p className="tabular-nums">
                      <strong className="font-semibold text-on-surface-blush">TID:</strong>{' '}
                      {activeOrder.paymentDetails.transactionId.trim()}
                    </p>
                  )}
                {activeOrder.giftNote && (
                  <p>
                    <strong className="font-semibold text-on-surface-blush">Gift note:</strong>{' '}
                    &ldquo;{activeOrder.giftNote}&rdquo;
                  </p>
                )}
              </div>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                buildOrderMessage(activeOrder)
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="no-print w-full inline-flex items-center justify-center gap-2 rounded-full bg-plum px-6 py-3.5 text-on-primary shadow-sm hover:bg-plum/90 transition-colors duration-150"
            >
              <span className="font-label text-[15px] font-semibold">
                Confirm order on WhatsApp
              </span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleCopyReceipt}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-outline-soft bg-surface-card px-3 py-2.5 text-on-surface hover:bg-primary-soft/40 transition-colors duration-150"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-plum" aria-hidden="true" />
                    <span className="font-label text-[13px] font-semibold text-plum">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-muted-ink" aria-hidden="true" />
                    <span className="font-label text-[13px] font-semibold">Copy</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-outline-soft bg-surface-card px-3 py-2.5 text-on-surface hover:bg-primary-soft/40 transition-colors duration-150"
              >
                <Printer className="w-4 h-4 text-muted-ink" aria-hidden="true" />
                <span className="font-label text-[13px] font-semibold">Print</span>
              </button>

              <button
                type="button"
                onClick={entries.length > 0 ? handleDoneAndClear : onClose}
                className="rounded-full bg-primary-soft border border-outline-soft px-3 py-2.5 text-on-primary-soft hover:bg-outline-soft/40 transition-colors duration-150"
              >
                <span className="font-label text-[13px] font-semibold">
                  {entries.length > 0 ? 'Done' : 'Close'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

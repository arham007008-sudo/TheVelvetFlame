import { useState } from 'react';
import {
  Smartphone,
  Landmark,
  Banknote,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { WHATSAPP_DISPLAY } from '../data/products';

export type PaymentMethod = 'JazzCash' | 'Easypaisa' | 'Bank Transfer' | 'Cash on Delivery';

export interface PaymentDetails {
  walletNumber: string;
  transactionId: string;
  senderBank: string;
  codConfirmed: boolean;
}

interface PaymentMethodPickerProps {
  selected: PaymentMethod;
  details: PaymentDetails;
  onSelect: (method: PaymentMethod) => void;
  onDetailsChange: (patch: Partial<PaymentDetails>) => void;
  error?: string;
}

interface MethodMeta {
  id: PaymentMethod;
  title: string;
  subtitle: string;
  tag: string;
  accentClass: string;
  iconBgClass: string;
  icon: typeof Smartphone;
}

const METHODS: MethodMeta[] = [
  {
    id: 'JazzCash',
    title: 'JazzCash',
    subtitle: 'Mobile wallet transfer',
    tag: 'Instant',
    accentClass: 'text-[#8C1D28]',
    iconBgClass: 'bg-[#FBEAEC] text-[#8C1D28]',
    icon: Smartphone,
  },
  {
    id: 'Easypaisa',
    title: 'Easypaisa',
    subtitle: 'Mobile wallet transfer',
    tag: 'Instant',
    accentClass: 'text-[#146C43]',
    iconBgClass: 'bg-[#E6F4EC] text-[#146C43]',
    icon: Smartphone,
  },
  {
    id: 'Bank Transfer',
    title: 'Bank Transfer / Raast',
    subtitle: 'IBFT, HBL, Meezan, Alfalah & all banks',
    tag: 'No fee',
    accentClass: 'text-plum',
    iconBgClass: 'bg-primary-soft text-plum',
    icon: Landmark,
  },
  {
    id: 'Cash on Delivery',
    title: 'Cash on Delivery',
    subtitle: 'Pay in cash when your parcel arrives',
    tag: 'Pay later',
    accentClass: 'text-gold',
    iconBgClass: 'bg-[#F8EFE5] text-gold',
    icon: Banknote,
  },
];

export function PaymentMethodPicker({
  selected,
  details,
  onSelect,
  onDetailsChange,
  error,
}: PaymentMethodPickerProps) {
  const [copiedNumber, setCopiedNumber] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY.replace(/\s+/g, ''));
      setCopiedNumber(true);
      window.setTimeout(() => setCopiedNumber(false), 1800);
    } catch {
      setCopiedNumber(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-headline text-[19px] font-medium text-on-surface">
          Payment method
        </span>
        <span className="inline-flex items-center gap-1 font-body text-[12px] text-muted-ink">
          <ShieldCheck className="w-3.5 h-3.5 text-plum" aria-hidden="true" />
          Verified manually
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Choose a payment method"
        className="rounded-[20px] border border-outline-soft bg-surface-card overflow-hidden divide-y divide-outline-soft/80"
      >
        {METHODS.map((method) => {
          const isSelected = selected === method.id;
          const Icon = method.icon;

          return (
            <div
              key={method.id}
              className={`transition-colors duration-150 ${
                isSelected ? 'bg-primary-soft/30' : 'bg-surface-card hover:bg-surface/80'
              }`}
            >
              <label className="flex items-center justify-between gap-3 px-4 py-3.5 cursor-pointer select-none">
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="radio"
                    name="checkout-payment-method"
                    value={method.id}
                    checked={isSelected}
                    onChange={() => onSelect(method.id)}
                    className="accent-plum w-4 h-4 shrink-0"
                  />
                  <div
                    className={`w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 ${method.iconBgClass}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-label text-[14px] font-semibold text-on-surface truncate">
                        {method.title}
                      </span>
                      <span className="text-muted-ink/40" aria-hidden="true">
                        &middot;
                      </span>
                      <span className={`font-label text-[12px] font-semibold ${method.accentClass} whitespace-nowrap`}>
                        {method.tag}
                      </span>
                    </div>
                    <p className="font-body text-[12px] leading-[17px] text-muted-ink truncate">
                      {method.subtitle}
                    </p>
                  </div>
                </div>
              </label>

              {/* Expandable method-specific details */}
              {isSelected && (
                <div className="px-4 pb-4 pt-1 sm:pl-[52px]">
                  {(method.id === 'JazzCash' || method.id === 'Easypaisa') && (
                    <div className="rounded-[14px] bg-surface border border-outline-soft/80 p-3.5 flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-[13px] leading-[19px] text-muted-ink">
                          Send total to{' '}
                          <span className="font-semibold text-on-surface tabular-nums">
                            {WHATSAPP_DISPLAY}
                          </span>{' '}
                          ({method.id})
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyNumber}
                          className="inline-flex items-center gap-1 rounded-full bg-surface-card border border-outline-soft px-3 py-1 font-label text-[12px] font-semibold text-plum hover:bg-primary-soft transition-colors duration-150 whitespace-nowrap"
                        >
                          {copiedNumber ? (
                            <>
                              <Check className="w-3 h-3" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              Copy number
                            </>
                          )}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <label className="flex flex-col gap-1">
                          <span className="font-label text-[12px] font-semibold text-muted-ink">
                            Your {method.id} number (optional)
                          </span>
                          <input
                            type="tel"
                            value={details.walletNumber}
                            onChange={(e) => onDetailsChange({ walletNumber: e.target.value })}
                            placeholder="03XX XXXXXXX"
                            className="rounded-[12px] border border-outline-soft bg-surface-card px-3 py-2 text-[14px] text-on-surface placeholder:text-muted-ink/50 tabular-nums focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum"
                          />
                        </label>
                        <label className="flex flex-col gap-1">
                          <span className="font-label text-[12px] font-semibold text-muted-ink">
                            Transaction ID / TID (optional)
                          </span>
                          <input
                            type="text"
                            value={details.transactionId}
                            onChange={(e) => onDetailsChange({ transactionId: e.target.value })}
                            placeholder="If already transferred"
                            className="rounded-[12px] border border-outline-soft bg-surface-card px-3 py-2 text-[14px] text-on-surface placeholder:text-muted-ink/50 tabular-nums focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum"
                          />
                        </label>
                      </div>

                      <p className="font-body text-[12px] leading-[17px] text-muted-ink">
                        You can also transfer after placing your order and share the screenshot on
                        WhatsApp.
                      </p>
                    </div>
                  )}

                  {method.id === 'Bank Transfer' && (
                    <div className="rounded-[14px] bg-surface border border-outline-soft/80 p-3.5 flex flex-col gap-2.5">
                      <p className="font-body text-[13px] leading-[19px] text-muted-ink">
                        We&rsquo;ll send our verified Raast / bank account details on WhatsApp as
                        soon as you place your order so you can pay safely from any banking app.
                      </p>
                      <label className="flex flex-col gap-1">
                        <span className="font-label text-[12px] font-semibold text-muted-ink">
                          Your bank or account name (optional)
                        </span>
                        <input
                          type="text"
                          value={details.senderBank}
                          onChange={(e) => onDetailsChange({ senderBank: e.target.value })}
                          placeholder="e.g. Meezan Bank — Ayesha Khan"
                          className="rounded-[12px] border border-outline-soft bg-surface-card px-3 py-2 text-[14px] text-on-surface placeholder:text-muted-ink/50 focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum"
                        />
                      </label>
                    </div>
                  )}

                  {method.id === 'Cash on Delivery' && (
                    <div className="rounded-[14px] bg-surface border border-outline-soft/80 p-3.5 flex flex-col gap-2.5">
                      <p className="font-body text-[13px] leading-[19px] text-muted-ink">
                        Pay in cash when your candles arrive. Please keep the exact amount ready
                        for smooth handover.
                      </p>
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={details.codConfirmed}
                          onChange={(e) => onDetailsChange({ codConfirmed: e.target.checked })}
                          className="accent-plum w-4 h-4 mt-0.5 shrink-0"
                        />
                        <span className="font-body text-[12px] leading-[18px] text-on-surface">
                          I confirm my delivery details are accurate and I&rsquo;ll be available to
                          receive this parcel.
                        </span>
                      </label>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {error && <p className="font-body text-[13px] text-plum">{error}</p>}
    </div>
  );
}

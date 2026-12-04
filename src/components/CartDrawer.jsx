import { bdt, FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import { pick, tr } from '../data/i18n';
import {
  BagIcon,
  CartIcon,
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  TruckIcon,
} from './Icons';
import PaymentLogo from './PaymentLogo';

export default function CartDrawer({
  open,
  onClose,
  cart,
  lang,
  itemCount,
  subtotal,
  deliveryFee,
  total,
  mode,
  area,
  slot,
  onInc,
  onDec,
  onRemove,
  onClear,
  onCheckout,
  onShop,
}) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const isEmpty = cart.length === 0;

  return (
    <div className={`fixed inset-0 z-[80] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-brand-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        className={`absolute inset-y-0 right-0 flex w-full max-w-[430px] flex-col bg-cream shadow-pop transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={tr(lang, 'yourBag')}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/5 bg-white px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <CartIcon className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-[15px] font-extrabold leading-tight text-ink">
                {tr(lang, 'yourBag')}
              </h2>
              <p className="text-[10.5px] text-ink/50">
                {itemCount} {tr(lang, 'items')} ·{' '}
                {mode === 'pickup' ? tr(lang, 'pickup') : pick(lang, area)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr(lang, 'close')}
            className="grid h-9 w-9 place-items-center rounded-full border border-black/10 text-ink/60 transition hover:border-brand-300 hover:text-brand-700"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {isEmpty ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white text-4xl shadow-soft ring-1 ring-black/5">
              🧺
            </span>
            <h3 className="text-base font-extrabold text-ink">{tr(lang, 'bagEmpty')}</h3>
            <p className="text-xs text-ink/50">{tr(lang, 'bagEmptyHint')}</p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onShop();
              }}
              className="btn-primary mt-1"
            >
              <BagIcon className="h-4 w-4" />
              {tr(lang, 'emptyCartCta')}
            </button>
          </div>
        ) : (
          <>
            {/* Free delivery progress */}
            <div className="border-b border-black/5 bg-white px-4 py-3">
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 text-brand-800">
                  <TruckIcon className="h-3.5 w-3.5" />
                  {remaining > 0
                    ? tr(lang, 'freeShippingHint').replace('{amount}', bdt(remaining))
                    : tr(lang, 'freeShippingWon')}
                </span>
                {remaining > 0 && (
                  <span className="shrink-0 text-ink/40">{Math.round(progress)}%</span>
                )}
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-lime-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 space-y-2 overflow-y-auto overscroll-contain px-3 py-3">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-2.5 rounded-2xl border border-black/[0.05] bg-white p-2.5 shadow-soft"
                >
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-50 via-cream to-emerald-50 text-3xl ring-1 ring-black/5">
                    {item.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-1">
                      <div className="min-w-0">
                        <p className="line-clamp-2 text-[12.5px] font-semibold leading-snug text-ink">
                          {pick(lang, item.name)}
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-ink/45">
                          {item.brand} · {item.variant}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.key)}
                        aria-label={tr(lang, 'remove')}
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-ink/35 transition hover:bg-rose-50 hover:text-rose-500"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-1.5 flex items-end justify-between gap-2">
                      <div className="flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50/70 p-0.5">
                        <button
                          type="button"
                          onClick={() => onDec(item.key)}
                          aria-label="Decrease quantity"
                          className="grid h-6 w-6 place-items-center rounded-full bg-white text-brand-700 shadow-sm transition hover:bg-brand-600 hover:text-white"
                        >
                          <MinusIcon className="h-3 w-3" />
                        </button>
                        <span className="min-w-[16px] text-center text-[11px] font-extrabold text-brand-800">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onInc(item.key)}
                          aria-label="Increase quantity"
                          className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white shadow-sm transition hover:bg-brand-700"
                        >
                          <PlusIcon className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-[12.5px] font-extrabold text-ink">
                          {bdt(item.price * item.qty)}
                        </p>
                        {item.oldPrice && (
                          <p className="text-[9.5px] text-ink/35 line-through">
                            {bdt(item.oldPrice * item.qty)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-between px-1 pt-1">
                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-ink/40 transition hover:text-rose-500"
                >
                  <TrashIcon className="h-3 w-3" />
                  {tr(lang, 'clearCart')}
                </button>
                <span className="inline-flex items-center gap-1 text-[10px] text-ink/40">
                  <CheckIcon className="h-3 w-3 text-brand-500" />
                  {pick(lang, { en: 'Prices include VAT', bn: 'দামে ভ্যাট অন্তর্ভুক্ত' })}
                </span>
              </div>
            </div>

            {/* Summary */}
            <div className="safe-bottom border-t border-black/5 bg-white px-4 pb-4 pt-3 shadow-[0_-8px_24px_-20px_rgba(0,0,0,.5)]">
              <div className="space-y-1.5 text-[12px]">
                <div className="flex justify-between text-ink/60">
                  <span>{tr(lang, 'subtotal')}</span>
                  <span className="font-semibold text-ink">{bdt(subtotal)}</span>
                </div>
                <div className="flex justify-between text-ink/60">
                  <span>
                    {tr(lang, 'deliveryFee')}
                    <span className="ml-1 text-[10px] text-ink/35">({pick(lang, slot)})</span>
                  </span>
                  <span className="font-semibold text-ink">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-600">{tr(lang, 'free')}</span>
                    ) : (
                      bdt(deliveryFee)
                    )}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-dashed border-black/10 pt-2">
                  <span className="text-[13px] font-bold text-ink">{tr(lang, 'total')}</span>
                  <span className="text-[19px] font-extrabold leading-none text-brand-800">
                    {bdt(total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onCheckout}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-700 to-brand-500 py-3 text-[13px] font-extrabold text-white shadow-soft transition hover:from-brand-800 hover:to-brand-600 active:scale-[.99]"
              >
                {tr(lang, 'checkout')}
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold">
                  {bdt(total)}
                </span>
              </button>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {['cod', 'bkash', 'nagad', 'rocket'].map((brand) => (
                    <PaymentLogo key={brand} brand={brand} className="h-4 w-auto" />
                  ))}
                </div>
                <span className="text-[9.5px] font-medium text-ink/40">
                  {tr(lang, 'securePay')}
                </span>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

import { bdt } from '../data/catalog';
import { pick, tr } from '../data/i18n';
import { BagIcon, CloseIcon, PinIcon, StoreIcon } from './Icons';
import PaymentLogo from './PaymentLogo';

const formatDate = (timestamp) =>
  new Date(timestamp).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

export default function OrdersModal({ open, onClose, orders, lang, onShop }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
      <div onClick={onClose} className="absolute inset-0 bg-brand-950/60 backdrop-blur-sm" />

      <div
        className="relative z-10 max-h-[92vh] w-full max-w-2xl animate-slide-up overflow-y-auto overscroll-contain rounded-t-3xl bg-cream shadow-pop sm:rounded-3xl"
        role="dialog"
        aria-modal="true"
        aria-label={tr(lang, 'ordersTitle')}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/5 bg-white/95 px-4 py-3.5 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <StoreIcon className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-[16px] font-extrabold leading-tight text-ink">
                {tr(lang, 'ordersTitle')}
              </h2>
              <p className="text-[10.5px] text-ink/45">
                {orders.length} {tr(lang, 'items')} · {pick(lang, { en: 'Saved on this device', bn: 'এই ডিভাইসে সংরক্ষিত' })}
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

        <div className="p-3 sm:p-5">
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white text-4xl shadow-soft ring-1 ring-black/5">
                🧾
              </span>
              <h3 className="text-base font-extrabold text-ink">{tr(lang, 'noOrders')}</h3>
              <p className="max-w-xs text-xs text-ink/50">{tr(lang, 'noOrdersHint')}</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShop();
                }}
                className="btn-primary mt-1"
              >
                <BagIcon className="h-4 w-4" />
                {tr(lang, 'startShopping')}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-2xl border border-black/[0.06] bg-white p-3.5 shadow-soft"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-extrabold text-ink">{order.id}</p>
                      <p className="text-[10.5px] text-ink/45">{formatDate(order.createdAt)}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700 ring-1 ring-amber-200">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                      {tr(lang, 'processing')}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {order.items.slice(0, 6).map((item) => (
                      <span
                        key={item.key}
                        title={pick(lang, item.name)}
                        className="grid h-9 w-9 place-items-center rounded-lg bg-cream text-lg ring-1 ring-black/5"
                      >
                        {item.emoji}
                      </span>
                    ))}
                    {order.items.length > 6 && (
                      <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-brand-50 px-1.5 text-[10px] font-bold text-brand-700">
                        +{order.items.length - 6}
                      </span>
                    )}
                    <span className="ml-auto text-right">
                      <span className="block text-[15px] font-extrabold text-brand-800">
                        {bdt(order.total)}
                      </span>
                      <span className="block text-[10px] text-ink/40">
                        {order.count} {tr(lang, 'items')}
                      </span>
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-dashed border-black/10 pt-2 text-[10.5px] text-ink/55">
                    <span className="inline-flex items-center gap-1">
                      <PinIcon className="h-3 w-3 text-brand-500" />
                      {order.method === 'pickup' ? tr(lang, 'pickup') : pick(lang, order.area)}
                    </span>
                    <span>{pick(lang, order.slot)}</span>
                    <span className="ml-auto inline-flex items-center gap-1.5">
                      <PaymentLogo brand={order.payment} className="h-4 w-auto" />
                      <span className="font-semibold text-ink/70">
                        {tr(lang, order.payment)}
                      </span>
                    </span>
                  </div>
                </article>
              ))}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShop();
                }}
                className="btn-ghost w-full"
              >
                {tr(lang, 'continueShopping')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

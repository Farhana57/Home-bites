import { useEffect, useState } from 'react';
import { bdt, HELPLINE, PAYMENT_METHODS } from '../data/catalog';
import { pick, tr } from '../data/i18n';
import { CheckIcon, CloseIcon, ClockIcon, PinIcon, ShieldIcon, TruckIcon } from './Icons';
import PaymentLogo from './PaymentLogo';

const EMPTY_FORM = { name: '', phone: '', address: '', note: '', txn: '' };

export default function CheckoutModal({
  open,
  onClose,
  cart,
  lang,
  subtotal,
  deliveryFee,
  total,
  mode,
  area,
  slot,
  onPlaceOrder,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [payment, setPayment] = useState('cod');
  const [placed, setPlaced] = useState(null);

  useEffect(() => {
    if (!open) {
      setPlaced(null);
      setErrors({});
      setForm(EMPTY_FORM);
      setPayment('cod');
    }
  }, [open]);

  if (!open) return null;

  const isPickup = mode === 'pickup';
  const chosen = PAYMENT_METHODS.find((method) => method.id === payment);

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 3) nextErrors.name = tr(lang, 'required');
    if (!/^01[3-9]\d{8}$/.test(form.phone.replace(/[\s-]/g, ''))) {
      nextErrors.phone = tr(lang, 'invalidPhone');
    }
    if (!isPickup && form.address.trim().length < 8) {
      nextErrors.address = tr(lang, 'required');
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const order = onPlaceOrder({
      customer: {
        name: form.name.trim(),
        phone: form.phone.replace(/[\s-]/g, ''),
        address: isPickup ? '' : form.address.trim(),
        note: form.note.trim(),
      },
      payment,
      paymentTxn: form.txn.trim(),
    });
    setPlaced(order);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
      <div onClick={onClose} className="absolute inset-0 bg-brand-950/60 backdrop-blur-sm" />

      <div
        className="relative z-10 max-h-[94vh] w-full max-w-4xl animate-slide-up overflow-y-auto overscroll-contain rounded-t-3xl bg-cream shadow-pop sm:rounded-3xl"
        role="dialog"
        aria-modal="true"
        aria-label={tr(lang, 'checkoutTitle')}
      >
        {placed ? (
          <div className="p-6 text-center sm:p-10">
            <button
              type="button"
              onClick={onClose}
              aria-label={tr(lang, 'close')}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-ink/60 transition hover:text-ink"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-lime-500 text-white shadow-card">
              <CheckIcon className="h-9 w-9" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
              {tr(lang, 'orderPlaced')}
            </h2>
            <p className="mx-auto mt-1 max-w-sm text-[12.5px] text-ink/55">
              {tr(lang, 'orderPlacedHint')}
            </p>

            <div className="mx-auto mt-5 grid max-w-lg grid-cols-2 gap-2 text-left">
              <div className="rounded-2xl border border-black/[0.06] bg-white p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40">
                  {tr(lang, 'orderId')}
                </p>
                <p className="mt-0.5 text-[14px] font-extrabold text-brand-800">{placed.id}</p>
              </div>
              <div className="rounded-2xl border border-black/[0.06] bg-white p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40">
                  {tr(lang, 'total')}
                </p>
                <p className="mt-0.5 text-[14px] font-extrabold text-ink">{bdt(placed.total)}</p>
              </div>
              <div className="rounded-2xl border border-black/[0.06] bg-white p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40">
                  {tr(lang, 'eta')}
                </p>
                <p className="mt-0.5 text-[12px] font-bold text-ink">
                  {isPickup
                    ? pick(lang, { en: 'Ready in 30 mins', bn: '৩০ মিনিটে প্রস্তুত' })
                    : pick(lang, slot)}
                </p>
              </div>
              <div className="rounded-2xl border border-black/[0.06] bg-white p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40">
                  {tr(lang, 'paidVia')}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[12px] font-bold text-ink">
                  <PaymentLogo brand={placed.payment} className="h-4 w-auto" />
                  {pick(lang, chosen.label)}
                </p>
              </div>
            </div>

            <div className="mx-auto mt-3 flex max-w-lg items-center gap-2 rounded-2xl bg-brand-50 p-3 text-left text-[11.5px] text-brand-900 ring-1 ring-brand-100">
              <PinIcon className="h-4 w-4 shrink-0 text-brand-600" />
              <span>
                {isPickup
                  ? `${tr(lang, 'pickup')}: ${pick(lang, area)} · ${tr(lang, 'outlets')}`
                  : `${pick(lang, area)}, Sylhet · ${placed.customer.address}`}
              </span>
            </div>

            <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <button type="button" onClick={onClose} className="btn-primary w-full sm:w-auto">
                {tr(lang, 'continueShopping')}
              </button>
                         <a href={`tel:${HELPLINE.phone}`} className="btn-ghost w-full sm:w-auto">
             {tr(lang, 'helpline')} · {HELPLINE.phone}
          </a>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/5 bg-white px-4 py-3.5 sm:px-6">
              <div>
                <h2 className="text-[17px] font-extrabold leading-tight text-ink">
                  {tr(lang, 'checkoutTitle')}
                </h2>
                <p className="text-[10.5px] text-ink/45">
                  {pick(lang, mode === 'pickup' ? { en: 'Pickup from outlet', bn: 'আউটলেট থেকে সংগ্রহ' } : { en: 'Home delivery', bn: 'হোম ডেলিভারি' })}{' '}
                  · {pick(lang, area)} · {pick(lang, slot)}
                </p>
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

            <form onSubmit={submit} className="grid gap-0 md:grid-cols-[1.15fr_.85fr]">
              {/* Left: details & payment */}
              <div className="px-4 py-4 sm:px-6">
                {cart.length === 0 ? (
                  <p className="py-10 text-center text-sm text-ink/50">{tr(lang, 'bagEmpty')}</p>
                ) : (
                  <>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-700 text-[10px] font-bold text-white">
                        1
                      </span>
                      <h3 className="text-[12.5px] font-extrabold uppercase tracking-wide text-ink/70">
                        {tr(lang, 'customerDetails')}
                      </h3>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block sm:col-span-1">
                        <span className="mb-1 block text-[11px] font-semibold text-ink/60">
                          {tr(lang, 'fullName')}
                        </span>
                        <input
                          value={form.name}
                          onChange={(event) => update('name', event.target.value)}
                          placeholder="Ayesha Rahman"
                          className="field"
                          autoComplete="name"
                        />
                        {errors.name && (
                          <span className="mt-1 block text-[10.5px] font-semibold text-rose-600">
                            {errors.name}
                          </span>
                        )}
                      </label>

                      <label className="block sm:col-span-1">
                        <span className="mb-1 block text-[11px] font-semibold text-ink/60">
                          {tr(lang, 'phone')}
                        </span>
                        <input
                          value={form.phone}
                          onChange={(event) => update('phone', event.target.value)}
                          placeholder="01759-945057"
                          inputMode="tel"
                          maxLength={14}
                          className="field"
                          autoComplete="tel"
                        />
                        {errors.phone && (
                          <span className="mt-1 block text-[10.5px] font-semibold text-rose-600">
                            {errors.phone}
                          </span>
                        )}
                      </label>

                      {!isPickup && (
                        <label className="block sm:col-span-2">
                          <span className="mb-1 block text-[11px] font-semibold text-ink/60">
                            {tr(lang, 'address')}
                          </span>
                          <textarea
                            value={form.address}
                            onChange={(event) => update('address', event.target.value)}
                            rows={2}
                            placeholder={pick(lang, {
                              en: 'House 12, Road 3, Zindabazar, Sylhet',
                              bn: 'বাড়ি ১২, রোড ৩, জিন্দাবাজার, সিলেট',
                            })}
                            className="field resize-none"
                            autoComplete="street-address"
                          />
                          {errors.address && (
                            <span className="mt-1 block text-[10.5px] font-semibold text-rose-600">
                              {errors.address}
                            </span>
                          )}
                        </label>
                      )}

                      <label className="block sm:col-span-2">
                        <span className="mb-1 block text-[11px] font-semibold text-ink/60">
                          {tr(lang, 'note')}
                        </span>
                        <input
                          value={form.note}
                          onChange={(event) => update('note', event.target.value)}
                          placeholder={pick(lang, {
                            en: 'Call before arriving · ring the bell twice',
                            bn: 'আসার আগে কল করুন · দুইবার বেল বাজাবেন',
                          })}
                          className="field"
                        />
                      </label>
                    </div>

                    <div className="my-4 h-px bg-black/5" />

                    <div className="mb-2 flex items-center gap-2">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-700 text-[10px] font-bold text-white">
                        2
                      </span>
                      <h3 className="text-[12.5px] font-extrabold uppercase tracking-wide text-ink/70">
                        {tr(lang, 'paymentMethod')}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {PAYMENT_METHODS.map((method) => {
                        const active = method.id === payment;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setPayment(method.id)}
                            aria-pressed={active}
                            className={`flex flex-col gap-1.5 rounded-xl border p-2.5 text-left transition ${
                              active
                                ? 'border-brand-500 bg-white ring-2 ring-brand-500/20'
                                : 'border-black/10 bg-white/70 hover:border-brand-300'
                            }`}
                          >
                            <span className="flex items-center justify-between">
                              <PaymentLogo brand={method.logo} className="h-6 w-auto" />
                              <span
                                className={`grid h-4 w-4 place-items-center rounded-full border ${
                                  active
                                    ? 'border-brand-600 bg-brand-600 text-white'
                                    : 'border-black/20'
                                }`}
                              >
                                {active && <CheckIcon className="h-2.5 w-2.5" />}
                              </span>
                            </span>
                            <span className="text-[11px] font-bold text-ink">
                              {pick(lang, method.label)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-2 rounded-xl bg-brand-50 px-3 py-2 text-[10.5px] leading-snug text-brand-900/70">
                      {pick(lang, chosen.hint)}
                    </p>

                    {payment !== 'cod' && (
                      <label className="mt-3 block">
                        <span className="mb-1 block text-[11px] font-semibold text-ink/60">
                          {tr(lang, 'txnId')}
                        </span>
                        <input
                          value={form.txn}
                          onChange={(event) => update('txn', event.target.value)}
                          placeholder="e.g. 8N7A2K9LQ1"
                          className="field"
                        />
                      </label>
                    )}
                  </>
                )}
              </div>

              {/* Right: summary */}
              <div className="border-t border-black/5 bg-white px-4 py-4 sm:px-5 md:border-l md:border-t-0">
                <h3 className="text-[12.5px] font-extrabold uppercase tracking-wide text-ink/70">
                  {tr(lang, 'orderSummary')}
                </h3>

                <div className="mt-2 max-h-52 space-y-1.5 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.key} className="flex items-center gap-2 text-[11px]">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cream text-base ring-1 ring-black/5">
                        {item.emoji}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-ink">
                          {pick(lang, item.name)}
                        </span>
                        <span className="block text-[10px] text-ink/40">
                          {item.variant} × {item.qty}
                        </span>
                      </span>
                      <span className="shrink-0 font-bold text-ink">
                        {bdt(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 space-y-1.5 border-t border-dashed border-black/10 pt-2 text-[11.5px]">
                  <div className="flex justify-between text-ink/55">
                    <span>{tr(lang, 'subtotal')}</span>
                    <span className="font-semibold text-ink">{bdt(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink/55">
                    <span>{tr(lang, 'deliveryFee')}</span>
                    <span className="font-semibold text-ink">
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-600">{tr(lang, 'free')}</span>
                      ) : (
                        bdt(deliveryFee)
                      )}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between pt-1">
                    <span className="font-bold text-ink">{tr(lang, 'total')}</span>
                    <span className="text-lg font-extrabold text-brand-800">{bdt(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className="mt-3 w-full rounded-full bg-gradient-to-r from-accent-600 to-accent-400 py-3 text-[13px] font-extrabold text-white shadow-soft transition hover:from-accent-700 hover:to-accent-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {tr(lang, 'placeOrder')} · {bdt(total)}
                </button>

                <div className="mt-2 flex items-center justify-center gap-1 text-[9.5px] text-ink/40">
                  <ShieldIcon className="h-3 w-3 text-brand-500" />
                  {tr(lang, 'securePay')}
                </div>

                <div className="mt-2 space-y-1.5 rounded-xl bg-cream p-2.5 text-[10.5px] text-ink/55">
                  <p className="flex items-start gap-1.5">
                    <TruckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                    {isPickup
                      ? pick(lang, { en: 'Pickup from our outlet — ready in 30 minutes.', bn: 'আমাদের আউটলেট থেকে সংগ্রহ — ৩০ মিনিটে প্রস্তুত।' })
                      : pick(lang, { en: 'Delivered within 1–2 hours across Sylhet.', bn: 'সিলেটজুড়ে ১–২ ঘণ্টায় ডেলিভারি।' })}
                  </p>
                  <p className="flex items-start gap-1.5">
                    <ClockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                    {pick(lang, slot)}
                  </p>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

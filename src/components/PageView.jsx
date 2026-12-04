import { useMemo, useState } from 'react';
import { bdt, CATEGORIES, PRODUCTS } from '../data/catalog';
import { pick } from '../data/i18n';
import ProductCard from './ProductCard';

const COLLECTION_META = {
  'all-products': { en: 'All Products', bn: 'সব পণ্যসমূহ' },
  seasonal: { en: 'Seasonal Collection', bn: 'সিজনাল কালেকশন' },
  'poultry-meat': { en: 'Poultry & Meat', bn: 'পোল্ট্রি ও মাংস' },
  'rice-pulse-grains': { en: 'Rice, Pulse & Grains', bn: 'চাল, ডাল ও শস্য' },
  honey: { en: 'Honey', bn: 'মধু' },
  'combo-offer': { en: 'Combo Offer', bn: 'কম্বো অফার' },
  spices: { en: 'Spices', bn: 'মসলা' },
  oil: { en: 'Oil', bn: 'তেল' },
  'tea-snacks-drinks': { en: 'Tea, Snacks & Drinks', bn: 'চা, স্ন্যাক্স ও ড্রিংকস' },
  'super-foods': { en: 'Super Foods', bn: 'সুপার ফুডস' },
  'sweeteners-dairy': { en: 'Sweeteners & Dairy', bn: 'চিনি, গুড় ও ডেইরি' },
  'dry-fish': { en: 'Dry Fish', bn: 'শুঁটকি মাছ' },
  'pickles-chutney': { en: 'Pickles & Chutney', bn: 'আচার ও চাটনি' },
  'nuts-dates': { en: 'Nuts & Dates', bn: 'বাদাম ও খেজুর' },
};

const OUTLETS = [
  {
    name: { en: 'Zindabazar Flagship Outlet', bn: 'জিন্দাবাজার ফ্ল্যাগশিপ আউটলেট' },
    address: { en: 'Zindabazar Main Road, Sylhet', bn: 'জিন্দাবাজার মেইন রোড, সিলেট' },
    hours: { en: '9:00 AM – 10:30 PM', bn: 'সকাল ৯:০০ – রাত ১০:৩০' },
    phone: '01759945057',
  },
  {
    name: { en: 'Uposhohor Express Hub', bn: 'উপশহর এক্সপ্রেস হাব' },
    address: { en: 'Block D, Shahjalal Uposhohor, Sylhet', bn: 'ব্লক ডি, শাহজালাল উপশহর, সিলেট' },
    hours: { en: '9:30 AM – 10:00 PM', bn: 'সকাল ৯:৩০ – রাত ১০:০০' },
    phone: '01759945057',
  },
  {
    name: { en: 'Amberkhana & Subidbazar Point', bn: 'আম্বরখানা ও সুবিদবাজার পয়েন্ট' },
    address: { en: 'Amberkhana Point, Sylhet', bn: 'আম্বরখানা পয়েন্ট, সিলেট' },
    hours: { en: '10:00 AM – 10:00 PM', bn: 'সকাল ১০:০০ – রাত ১০:০০' },
    phone: '01759945057',
  },
];

const IMPACT_STORIES = [
  {
    title: { en: 'Direct Farmer Sourcing', bn: 'সরাসরি কৃষক থেকে সংগ্রহ' },
    desc: {
      en: 'Fair farm-gate pricing and direct procurement from local growers without middlemen.',
      bn: 'মধ্যস্বত্বভোগী ছাড়াই সরাসরি স্থানীয় কৃষক ও উৎপাদকদের কাছ থেকে ন্যায্য মূল্যে পণ্য সংগ্রহ।',
    },
    stat: '100% Traceable',
  },
  {
    title: { en: 'Pure & Adulteration-Free', bn: 'ভেজালমুক্ত ও বিশুদ্ধ মান' },
    desc: {
      en: 'Carefully inspected spices, honey, oils, and dry goods packed for everyday family health.',
      bn: 'পরিবারের দৈনন্দিন সুস্থতার জন্য যাচাইকৃত মসলা, মধু, তেল ও শুকনো খাবার প্যাকেজিং।',
    },
    stat: 'Lab & Quality Checked',
  },
  {
    title: { en: 'Women & Youth Empowerment', bn: 'নারী ও তরুণদের কর্মসংস্থান' },
    desc: {
      en: 'Supporting regional packaging, delivery, and local entrepreneurship across Sylhet.',
      bn: 'সিলেটসহ বিভিন্ন এলাকায় প্যাকেজিং, ডেলিভারি ও স্থানীয় উদ্যোক্তা তৈরিতে কাজ।',
    },
    stat: 'Local Community',
  },
];

const BLOG_POSTS = [
  {
    title: {
      en: 'How to Spot Pure Mustard Oil & Raw Honey at Home',
      bn: 'ঘরে বসেই খাঁটি সরিষার তেল ও কাঁচা মধু চেনার সহজ উপায়',
    },
    date: 'Dec 2026',
    tag: { en: 'Food Guide', bn: 'ফুড গাইড' },
    summary: {
      en: 'Practical tips on aroma, texture, and natural crystallization for everyday kitchen essentials.',
      bn: 'দৈনন্দিন রান্নাঘরের জরুরি পণ্যের ঘ্রাণ, ঘনত্ব ও প্রাকৃতিক গুণগত মান বোঝার সহজ টিপস।',
    },
  },
  {
    title: {
      en: 'Smart Monthly Grocery & Combo Planning for Families',
      bn: 'পরিবারের মাসিক বাজার ও কম্বো প্ল্যানিংয়ের স্মার্ট উপায়',
    },
    date: 'Nov 2026',
    tag: { en: 'Savings', bn: 'সাশ্রয়' },
    summary: {
      en: 'Combine staples, spices, and seasonal packs to save time and cut monthly grocery costs.',
      bn: 'চাল, ডাল, মসলা ও সিজনাল প্যাক মিলিয়ে সময় ও মাসিক বাজার খরচ সাশ্রয় করুন।',
    },
  },
  {
    title: {
      en: 'Sylheti Pickles, Dry Fish & Traditional Flavors',
      bn: 'সিলেটি আচার, শুঁটকি ও ঐতিহ্যবাহী স্বাদের গল্প',
    },
    date: 'Oct 2026',
    tag: { en: 'Heritage', bn: 'ঐতিহ্য' },
    summary: {
      en: 'Exploring traditional regional recipes and hygienic preservation methods.',
      bn: 'অঞ্চলভিত্তিক ঐতিহ্যবাহী স্বাদ এবং স্বাস্থ্যসম্মত সংরক্ষণ পদ্ধতির বিস্তারিত।',
    },
  },
];

function InquiryForm({ typeLabel, lang }) {
  const [form, setForm] = useState({ name: '', phone: '', city: '', note: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-base font-extrabold text-green-800">
          {pick(lang, {
            en: `Thank you! Your ${typeLabel} inquiry has been received.`,
            bn: `ধন্যবাদ! আপনার ${typeLabel} আবেদনটি সফলভাবে জমা হয়েছে।`,
          })}
        </p>
        <p className="mt-1 text-xs text-ink/70">
          {pick(lang, {
            en: 'Our team will contact you shortly.',
            bn: 'আমাদের টিম খুব শীঘ্রই আপনার সাথে যোগাযোগ করবে।',
          })}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({ name: '', phone: '', city: '', note: '' });
          }}
          className="mt-4 rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-5 py-2 text-xs font-bold text-white"
        >
          {pick(lang, { en: 'Send Another', bn: 'আরেকটি পাঠান' })}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
      <input
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder={pick(lang, { en: 'Your Name / Organization', bn: 'আপনার নাম / প্রতিষ্ঠানের নাম' })}
        className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
      />
      <input
        required
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        placeholder={pick(lang, { en: 'Phone / WhatsApp Number', bn: 'ফোন / হোয়াটসঅ্যাপ নম্বর' })}
        className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
      />
      <input
        value={form.city}
        onChange={(e) => setForm({ ...form, city: e.target.value })}
        placeholder={pick(lang, { en: 'Area / District (e.g. Sylhet)', bn: 'এলাকা / জেলা (যেমন: সিলেট)' })}
        className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
      />
      <input
        value={form.note}
        onChange={(e) => setForm({ ...form, note: e.target.value })}
        placeholder={pick(lang, { en: 'Requirement / Investment Note', bn: 'প্রয়োজন বা ইনভেস্টমেন্ট নোট' })}
        className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
      />
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110 sm:w-auto sm:px-8"
        >
          {pick(lang, { en: 'Submit Request', bn: 'আবেদন জমা দিন' })}
        </button>
      </div>
    </form>
  );
}

export default function PageView({
  page,
  lang,
  onBackHome,
  onSelectCategory,
  getQty,
  onAdd,
  onInc,
  onDec,
}) {
  const [selectedCat, setSelectedCat] = useState('all');

  const heading = useMemo(() => {
    if (COLLECTION_META[page]) return COLLECTION_META[page];
    const map = {
      offers: { en: 'Offers & Special Deals', bn: 'অফার ও স্পেশাল ডিলস' },
      products: { en: 'All Products', bn: 'সব পণ্যসমূহ' },
      corporate: { en: 'Corporate Orders & Gifting', bn: 'কর্পোরেট অর্ডার ও গিফটিং' },
      distributor: { en: 'Become a Distributor', bn: 'ডিস্ট্রিবিউটরশিপ' },
      franchisee: { en: 'Franchisee Opportunity', bn: 'ফ্র্যাঞ্চাইজি সুযোগ' },
      outlets: { en: 'Our Outlets', bn: 'আমাদের আউটলেটসমূহ' },
      'impact-stories': { en: 'Impact Stories', bn: 'ইমপ্যাক্ট স্টোরিজ' },
      'halal-investment': { en: 'Halal Investment', bn: 'হালাল ইনভেস্টমেন্ট' },
      blog: { en: 'Blog & Food Guides', bn: 'ব্লগ ও ফুড গাইড' },
    };
    return map[page] || { en: page, bn: page };
  }, [page]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS || [];
    if (page === 'offers' || page === 'combo-offer') {
      const discounted = list.filter(
        (p) => p.deal || (p.variants?.[0]?.oldPrice && p.variants[0].oldPrice > p.variants[0].price)
      );
      list = discounted.length ? discounted : list;
    } else if (page === 'seasonal') {
      list = list.filter((p) =>
        ['honey', 'spices', 'nuts-dates', 'pickles-chutney', 'dry-fish'].includes(p.cat)
      );
    } else if (page === 'poultry-meat') {
      list = list.filter((p) => ['meat', 'fish', 'egg'].includes(p.cat));
    } else if (page === 'rice-pulse-grains') {
      list = list.filter((p) => ['rice', 'dal', 'atta', 'grains'].includes(p.cat));
    } else if (page === 'honey') {
      list = list.filter((p) => p.cat === 'honey' || p.id?.includes('honey'));
    } else if (page === 'spices') {
      list = list.filter((p) => p.cat === 'spice' || p.id?.includes('spice'));
    } else if (page === 'oil') {
      list = list.filter((p) => p.cat === 'oil' || p.id?.includes('oil'));
    } else if (page === 'tea-snacks-drinks') {
      list = list.filter((p) =>
        ['tea', 'biscuit', 'chips', 'noodles', 'drink', 'juice', 'coffee'].includes(p.cat)
      );
    } else if (page === 'super-foods') {
      list = list.filter((p) =>
        ['fruit', 'veg', 'honey', 'cereal', 'nuts-dates'].includes(p.cat)
      );
    } else if (page === 'sweeteners-dairy') {
      list = list.filter((p) => ['milk', 'dairy', 'sugar', 'sweet'].includes(p.cat));
    } else if (page === 'dry-fish') {
      list = list.filter((p) => p.cat === 'fish' || p.id?.includes('fish'));
    } else if (page === 'pickles-chutney') {
      list = list.filter((p) => p.cat === 'sauce' || p.id?.includes('pickle'));
    } else if (page === 'nuts-dates') {
      list = list.filter((p) => p.id?.includes('nut') || p.id?.includes('date') || p.cat === 'fruit');
    }

    if (selectedCat !== 'all') {
      list = list.filter((p) => p.cat === selectedCat);
    }

    return list.length ? list : PRODUCTS || [];
  }, [page, selectedCat]);

  const showProductGrid =
    page === 'products' ||
    page === 'offers' ||
    Boolean(COLLECTION_META[page]);

  return (
    <section className="mx-auto max-w-[1440px] px-3 py-6 sm:px-5">
      {/* Page Hero Banner */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-red-700 via-green-700 to-red-700 p-5 text-white shadow-sm">
        <div>
          <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-200">
            Home Bites BD
          </span>
          <h1 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
            {pick(lang, heading)}
          </h1>
          <p className="mt-1 text-xs text-white/85 sm:text-sm">
            {pick(lang, {
              en: 'Fresh groceries, traditional essentials, and trusted service across Sylhet.',
              bn: 'সিলেটজুড়ে তাজা গ্রোসারি, ঐতিহ্যবাহী পণ্য ও নির্ভরযোগ্য সেবা।',
            })}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-green-900 shadow-sm transition hover:bg-amber-50"
        >
          {pick(lang, { en: '← Back to Home', bn: '← হোমে ফিরুন' })}
        </button>
      </div>

      {/* Product / Collection View */}
      {showProductGrid && (
        <>
          <div className="mb-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                selectedCat === 'all'
                  ? 'bg-gradient-to-r from-red-700 via-green-700 to-red-700 text-white'
                  : 'border border-black/10 bg-white text-ink/75 hover:border-green-600'
              }`}
            >
              {pick(lang, { en: 'All', bn: 'সব' })}
            </button>
            {(CATEGORIES || []).slice(0, 12).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedCat === cat.id
                    ? 'bg-gradient-to-r from-red-700 via-green-700 to-red-700 text-white'
                    : 'border border-black/10 bg-white text-ink/75 hover:border-green-600'
                }`}
              >
                {pick(lang, cat.name || cat)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                getQty={getQty}
                onAdd={onAdd}
                onInc={onInc}
                onDec={onDec}
              />
            ))}
          </div>
        </>
      )}

      {/* Outlets Page */}
      {page === 'outlets' && (
        <div className="grid gap-4 md:grid-cols-3">
          {OUTLETS.map((outlet, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft"
            >
              <span className="inline-block rounded-full bg-green-100 px-2.5 py-0.5 text-[11px] font-bold text-green-800">
                {pick(lang, { en: `Outlet #${idx + 1}`, bn: `আউটলেট #${idx + 1}` })}
              </span>
              <h2 className="mt-2 text-lg font-extrabold text-ink">
                {pick(lang, outlet.name)}
              </h2>
              <p className="mt-1.5 text-sm text-ink/75">{pick(lang, outlet.address)}</p>
              <p className="mt-2 text-xs font-semibold text-green-700">
                {pick(lang, outlet.hours)}
              </p>
              <a
                href={`tel:${outlet.phone}`}
                className="mt-4 inline-flex rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-4 py-1.5 text-xs font-bold text-white"
              >
                {pick(lang, { en: 'Call Outlet', bn: 'কল করুন' })}: {outlet.phone}
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Impact Stories Page */}
      {page === 'impact-stories' && (
        <div className="grid gap-4 md:grid-cols-3">
          {IMPACT_STORIES.map((story, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft"
            >
              <span className="inline-block rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700">
                {story.stat}
              </span>
              <h2 className="mt-2 text-lg font-extrabold text-ink">
                {pick(lang, story.title)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {pick(lang, story.desc)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Blog Page */}
      {page === 'blog' && (
        <div className="grid gap-4 md:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <article
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-green-800">
                    {pick(lang, post.tag)}
                  </span>
                  <span className="text-ink/50">{post.date}</span>
                </div>
                <h2 className="mt-3 text-base font-extrabold text-ink">
                  {pick(lang, post.title)}
                </h2>
                <p className="mt-2 text-sm text-ink/75">{pick(lang, post.summary)}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory?.('all')}
                className="mt-4 inline-flex w-fit rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-4 py-1.5 text-xs font-bold text-white"
              >
                {pick(lang, { en: 'Explore Products', bn: 'পণ্য দেখুন' })}
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Corporate, Distributor, Franchisee & Halal Investment */}
      {(page === 'corporate' ||
        page === 'distributor' ||
        page === 'franchisee' ||
        page === 'halal-investment') && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-5 shadow-soft">
            <h2 className="text-lg font-extrabold text-green-800">
              {pick(lang, { en: 'Why Partner With Us', bn: 'কেন আমাদের সাথে যুক্ত হবেন' })}
            </h2>
            <ul className="space-y-2.5 text-sm text-ink/80">
              <li>
                •{' '}
                {pick(lang, {
                  en: 'Consistent supply of daily essentials, spices, and specialty items.',
                  bn: 'দৈনন্দিন নিত্যপণ্য, মসলা ও বিশেষ পণ্যের নিয়মিত সরবরাহ।',
                })}
              </li>
              <li>
                •{' '}
                {pick(lang, {
                  en: 'Transparent partnership structure and dedicated support.',
                  bn: 'স্বচ্ছ পার্টনারশিপ কাঠামো ও সার্বক্ষণিক সাপোর্ট।',
                })}
              </li>
              <li>
                •{' '}
                {pick(lang, {
                  en: 'Strong customer demand in Sylhet and growing regional reach.',
                  bn: 'সিলেটসহ ক্রমবর্ধমান বাজারে শক্তিশালী গ্রাহক চাহিদা।',
                })}
              </li>
            </ul>
            <div className="rounded-xl bg-gradient-to-r from-red-50 via-green-50 to-red-50 p-3 text-xs font-bold text-ink">
              {pick(lang, { en: 'Starting Package / Minimum', bn: 'শুরু / মিনিমাম' })}:{' '}
              {bdt(50000)}
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft lg:col-span-2">
            <h2 className="mb-4 text-lg font-extrabold text-ink">
              {pick(lang, {
                en: `Send ${pick(lang, heading)} Inquiry`,
                bn: `${pick(lang, heading)}-এর জন্য আবেদন করুন`,
              })}
            </h2>
            <InquiryForm typeLabel={pick(lang, heading)} lang={lang} />
          </div>
        </div>
      )}
    </section>
  );
}
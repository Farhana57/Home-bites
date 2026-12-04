import { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import PageView from './components/PageView';
import DistributorPage from './components/DistributorPage';
import CorporatePage from './components/CorporatePage';
import Sidebar from './components/Sidebar';
import HeroSlider from './components/HeroSlider';
import FeatureStrip from './components/FeatureStrip';
import Countdown from './components/Countdown';
import SectionHeading from './components/SectionHeading';
import ProductCard from './components/ProductCard';
import ProductRail from './components/ProductRail';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrdersModal from './components/OrdersModal';
import KhaasSections from './components/KhaasSections';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

import {
  CATEGORIES,
  PRODUCTS,
  TIME_SLOTS,
  ZONES,
} from './data/catalog';
import { pick } from './data/i18n';

const PAGE_SLUGS = new Set([
  'offers',
  'products',
  'corporate',
  'distributor',
  'franchisee',
  'outlets',
  'impact-stories',
  'halal-investment',
  'blog',
  'all-products',
  'seasonal',
  'poultry-meat',
  'rice-pulse-grains',
  'honey',
  'combo-offer',
  'spices',
  'oil',
  'tea-snacks-drinks',
  'super-foods',
  'sweeteners-dairy',
  'dry-fish',
  'pickles-chutney',
  'nuts-dates',
]);

export default function App() {
  const [lang, setLang] = useState('bn');
  const [search, setSearch] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [mode, setMode] = useState('delivery');
  const [area, setArea] = useState(
    () => ZONES[0] || { id: 'zindabazar', en: 'Zindabazar', bn: 'জিন্দাবাজার' }
  );
  const [slot, setSlot] = useState(
    () => TIME_SLOTS[0] || { id: 'express', en: 'Today · 60m', bn: 'আজ · ৬০ মিনিট' }
  );
  const [activeCategory, setActiveCategory] = useState(null);
  const [activePage, setActivePage] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const allProducts = useMemo(() => (Array.isArray(PRODUCTS) ? PRODUCTS : []), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + (item.qty || 1), 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + (Number(item.price) || 0) * (item.qty || 1),
        0
      ),
    [cart]
  );

  const getQty = (id, variantLabel) => {
    const found = cart.find(
      (item) =>
        item.id === id &&
        (variantLabel ? item.variantLabel === variantLabel : true)
    );
    return found ? found.qty || 1 : 0;
  };

  const handleAdd = (product, variant) => {
    if (!product) return;
    const chosen = variant || product.variants?.[0] || {
      label: product.unit || '1 pc',
      price: product.price || 0,
    };
    const key = `${product.id}__${chosen.label}`;

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.key === key ||
          (item.id === product.id && item.variantLabel === chosen.label)
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: (next[idx].qty || 1) + 1 };
        return next;
      }
      return [
        ...prev,
        {
          ...product,
          key,
          variantLabel: chosen.label,
          price: chosen.price,
          oldPrice: chosen.oldPrice,
          qty: 1,
        },
      ];
    });
  };

  const handleInc = (id, variantLabel) => {
    setCart((prev) =>
      prev.map((item) => {
        const match =
          item.id === id &&
          (variantLabel ? item.variantLabel === variantLabel : true);
        return match ? { ...item, qty: (item.qty || 1) + 1 } : item;
      })
    );
  };

  const handleDec = (id, variantLabel) => {
    setCart((prev) =>
      prev
        .map((item) => {
          const match =
            item.id === id &&
            (variantLabel ? item.variantLabel === variantLabel : true);
          if (!match) return item;
          const nextQty = (item.qty || 1) - 1;
          return nextQty > 0 ? { ...item, qty: nextQty } : null;
        })
        .filter(Boolean)
    );
  };

  const handleUpdateQty = (id, deltaOrQty, direct = false) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id && item.key !== id) return item;
          const nextQty = direct ? deltaOrQty : (item.qty || 1) + deltaOrQty;
          return nextQty > 0 ? { ...item, qty: nextQty } : null;
        })
        .filter(Boolean)
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id && item.key !== id));
  };

  const handleClearCart = () => setCart([]);

  const handleHome = () => {
    setActivePage(null);
    setActiveCategory(null);
    setSearch('');
    setActiveSearch('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPage = (pageId) => {
    if (!pageId) {
      setActivePage(null);
      return;
    }
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryOrPage = (targetId) => {
    if (!targetId || targetId === 'all') {
      setActivePage(null);
      setActiveCategory(null);
      return;
    }
    if (PAGE_SLUGS.has(targetId)) {
      setActivePage(targetId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActivePage(null);
    setActiveCategory((prev) => (prev === targetId ? null : targetId));
  };

  const handleSearchSubmit = (term) => {
    setActivePage(null);
    setActiveSearch(String(term || '').trim());
    setActiveCategory(null);
  };

  const filteredProducts = useMemo(() => {
    const query = activeSearch.toLowerCase();
    return allProducts.filter((item) => {
      const itemCat = item.cat || item.category;
      const matchesCategory =
        !activeCategory ||
        activeCategory === 'all-products' ||
        itemCat === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const enTitle = String(
        item.name?.en || item.title?.en || item.name || item.title || ''
      ).toLowerCase();
      const bnTitle = String(item.name?.bn || item.title?.bn || '').toLowerCase();
      const cat = String(itemCat || '').toLowerCase();
      return enTitle.includes(query) || bnTitle.includes(query) || cat.includes(query);
    });
  }, [allProducts, activeCategory, activeSearch]);

  const dealProducts = useMemo(() => {
  const matched = allProducts.filter(
    (item) => item.deal || item.badge || item.discount || item.tag
  );
  if (matched.length >= 6) return matched.slice(0, 10);
  const extras = allProducts.filter((item) => !matched.includes(item));
  return [...matched, ...extras].slice(0, 8);
}, [allProducts]);

  const popularProducts = useMemo(() => allProducts.slice(0, 10), [allProducts]);

  const selectedCategoryObj = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategory) || null,
    [activeCategory]
  );

  const handlePlaceOrder = (orderDetails) => {
    const newOrder = {
      id: `HB-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString(),
      items: cart,
      total: subtotal,
      mode,
      area,
      slot,
      ...orderDetails,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);
    setOrdersOpen(true);
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar
        lang={lang}
        setLang={setLang}
        search={search}
        setSearch={setSearch}
        onSearch={handleSearchSubmit}
        onOpenSidebar={() => setSidebarOpen(true)}
        onHome={handleHome}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
        onOpenPage={handleOpenPage}
        cartCount={cartCount}
        subtotal={subtotal}
        mode={mode}
        setMode={setMode}
        area={area}
        setArea={setArea}
        slot={slot}
        setSlot={setSlot}
        onCategory={handleCategoryOrPage}
        activeCategory={activeCategory}
        activePage={activePage}
      />

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        lang={lang}
        activeCategory={activeCategory}
        onSelectCategory={(catId) => {
          handleCategoryOrPage(catId);
          setSidebarOpen(false);
        }}
      />

      {activePage ? (
        <main className="pb-20">
          {activePage === 'distributor' ? (
            <DistributorPage
              lang={lang}
              onBackHome={handleHome}
              getQty={getQty}
              onAdd={handleAdd}
              onInc={handleInc}
              onDec={handleDec}
            />
          ) : activePage === 'corporate' ? (
            <CorporatePage lang={lang} onBackHome={handleHome} />
          ) : (
            <PageView
              page={activePage}
              lang={lang}
              onBackHome={handleHome}
              onSelectCategory={(catId) => {
                handleCategoryOrPage(catId);
              }}
              getQty={getQty}
              onAdd={handleAdd}
              onInc={handleInc}
              onDec={handleDec}
            />
          )}
        </main>
      ) : (
        <main className="space-y-8 pb-20">
          <HeroSlider
            lang={lang}
            onHighlight={() => {
              const el = document.getElementById('deals-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            onBrowse={() => {
              const el = document.getElementById('catalog-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          <FeatureStrip lang={lang} />

          <KhaasSections
            lang={lang}
            onSelectCategory={(catId) => {
              if (PAGE_SLUGS.has(catId)) {
                handleOpenPage(catId);
              } else {
                setActiveCategory(catId);
                document
                  .getElementById('catalog-section')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          />

          <section id="deals-section" className="mx-auto max-w-[1440px] px-3 sm:px-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <SectionHeading
                lang={lang}
                title={pick(lang, { en: 'Flash Deals & Savings', bn: 'ফ্ল্যাশ ডিল ও বিশেষ ছাড়' })}
                subtitle={pick(lang, {
                  en: 'Fresh groceries and daily essentials at special prices',
                  bn: 'তাজা গ্রোসারি ও নিত্যপ্রয়োজনীয় পণ্যে বিশেষ ছাড়',
                })}
              />
              <Countdown lang={lang} />
            </div>

            <ProductRail
              products={dealProducts.length ? dealProducts : popularProducts}
              lang={lang}
              cart={cart}
              getQty={getQty}
              onAdd={handleAdd}
              onInc={handleInc}
              onDec={handleDec}
              onUpdateQty={handleUpdateQty}
            />
          </section>

          <section id="catalog-section" className="mx-auto max-w-[1440px] px-3 sm:px-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <SectionHeading
                lang={lang}
                title={
                  selectedCategoryObj
                    ? pick(lang, selectedCategoryObj)
                    : activeSearch
                      ? pick(lang, {
                          en: `Search: "${activeSearch}"`,
                          bn: `খোঁজা হয়েছে: "${activeSearch}"`,
                        })
                      : pick(lang, { en: 'Fresh Daily Bazar', bn: 'তাজা ডেইলি বাজার' })
                }
                subtitle={pick(lang, {
                  en: `${filteredProducts.length} items available`,
                  bn: `${filteredProducts.length}টি পণ্য পাওয়া যাচ্ছে`,
                })}
              />

              {(activeCategory || activeSearch) && (
                <button
                  type="button"
                  onClick={handleHome}
                  className="rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-bold text-brand-800 transition hover:bg-brand-50"
                >
                  {lang === 'bn' ? 'সব পণ্য দেখুন' : 'Show All'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  cart={cart}
                  getQty={getQty}
                  onAdd={handleAdd}
                  onInc={handleInc}
                  onDec={handleDec}
                  onUpdateQty={handleUpdateQty}
                />
              ))}
            </div>
          </section>
        </main>
      )}

      <Footer
        lang={lang}
        onCategory={(catId) => {
          handleCategoryOrPage(catId);
          document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lang={lang}
        cart={cart}
        subtotal={subtotal}
        mode={mode}
        area={area}
        slot={slot}
        onAdd={handleAdd}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={handleClearCart}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        lang={lang}
        cart={cart}
        subtotal={subtotal}
        mode={mode}
        area={area}
        slot={slot}
        onPlaceOrder={handlePlaceOrder}
      />

      <OrdersModal
        open={ordersOpen}
        onClose={() => setOrdersOpen(false)}
        lang={lang}
        orders={orders}
      />

      <FloatingButtons
        phoneNumber="8801759945057"
        message="আসসালামু আলাইকুম Home Bites, আমি একটি অর্ডার সম্পর্কে জানতে চাই।"
      />
    </div>
  );
}
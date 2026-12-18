import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { CartDrawer } from './components/CartDrawer';
import { CatalogPage } from './components/CatalogPage';
import { CheckoutModal } from './components/CheckoutModal';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { OrdersPage } from './components/OrdersPage';
import { ProductModal } from './components/ProductModal';
import { INITIAL_TESTIMONIALS } from './data/products';
import { CartItem, OrderRecord, PageRoute, Product, Testimonial } from './types';

const STORAGE_CART_KEY = 'jabutas_cart_v1';
const STORAGE_ORDERS_KEY = 'jabutas_orders_v1';
const STORAGE_REVIEWS_KEY = 'jabutas_reviews_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [catalogCategoryHint, setCatalogCategoryHint] = useState<string | undefined>(undefined);
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_CART_KEY, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_ORDERS_KEY, [])
  );
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    readStorage<Testimonial[]>(STORAGE_REVIEWS_KEY, INITIAL_TESTIMONIALS)
  );

  const [zoomProduct, setZoomProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [resumeOrder, setResumeOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(testimonials));
    } catch {
      // Ignore storage quota errors
    }
  }, [testimonials]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const handleNavigate = (page: PageRoute, hash?: string) => {
    setActivePage(page);
    if (page === 'produk') {
      setCatalogCategoryHint(hash);
    } else {
      setCatalogCategoryHint(undefined);
    }

    if (hash && page === 'about') {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(`${product.name} ditambahkan ke tas belanja`);
  };

  const handleBuyNow = (product: Product, qty = 1) => {
    setResumeOrder(null);
    setCheckoutItems([{ product, quantity: qty }]);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQty = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleProceedFromCart = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setResumeOrder(null);
    setCheckoutItems(cart);
    setIsCheckoutOpen(true);
  };

  const handleOrderCreated = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  };

  const handleOrderUpdated = (updated: OrderRecord) => {
    setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
  };

  const handleClearCartAfterOrder = () => {
    if (!resumeOrder && checkoutItems.length === cart.length) {
      const checkoutIds = new Set(checkoutItems.map((c) => c.product.id));
      const allFromCart = cart.every((c) => checkoutIds.has(c.product.id));
      if (allFromCart) {
        setCart([]);
      }
    }
  };

  const handleResumeOrder = (order: OrderRecord) => {
    setResumeOrder(order);
    setCheckoutItems(order.items);
    setIsCheckoutOpen(true);
  };

  const handleAddTestimonial = (review: Omit<Testimonial, 'id' | 'tanggal'>) => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const newReview: Testimonial = {
      ...review,
      id: `t-${Date.now()}`,
      tanggal: formattedDate,
    };
    setTestimonials((prev) => [newReview, ...prev]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen overflow-x-clip flex flex-col bg-noir text-cream">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        ordersCount={orders.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            testimonials={testimonials}
            onAddTestimonial={handleAddTestimonial}
            onNavigate={handleNavigate}
            onZoomProduct={setZoomProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
          />
        )}

        {activePage === 'produk' && (
          <CatalogPage
            initialCategory={catalogCategoryHint}
            onZoomProduct={setZoomProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
          />
        )}

        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {activePage === 'kontak' && <ContactPage />}

        {activePage === 'pesanan' && (
          <OrdersPage
            orders={orders}
            onResumePayment={handleResumeOrder}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductModal
        product={zoomProduct}
        onClose={() => setZoomProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedFromCart}
        onBrowseCatalog={() => handleNavigate('produk')}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={checkoutItems}
        existingOrder={resumeOrder}
        onClose={() => {
          setIsCheckoutOpen(false);
          setResumeOrder(null);
        }}
        onOrderCreated={handleOrderCreated}
        onOrderUpdated={handleOrderUpdated}
        onClearCartAfterOrder={handleClearCartAfterOrder}
        onGoToOrders={() => handleNavigate('pesanan')}
      />

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 z-40 flex items-center gap-3 px-4 py-3 rounded-xl bg-surface border border-gold/50 shadow-2xl text-xs sm:text-sm text-cream"
        >
          <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage('');
              setIsCartOpen(true);
            }}
            className="text-gold font-semibold hover:underline cursor-pointer ml-1"
          >
            Lihat Tas
          </button>
        </div>
      )}
    </div>
  );
}

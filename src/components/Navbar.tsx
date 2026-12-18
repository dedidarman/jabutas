import { createPortal } from 'react-dom';
import { Home, Info, PackageCheck, Phone, ShoppingBag, Sparkles } from 'lucide-react';
import { PageRoute } from '../types';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
  cartCount: number;
  ordersCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Beranda' },
  { id: 'produk', label: 'Koleksi' },
  { id: 'about', label: 'Tentang Kami' },
  { id: 'kontak', label: 'Kontak' },
  { id: 'pesanan', label: 'Pesanan' },
];

const MOBILE_NAV_ITEMS: { id: PageRoute; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Beranda', icon: Home },
  { id: 'produk', label: 'Koleksi', icon: Sparkles },
  { id: 'about', label: 'Tentang', icon: Info },
  { id: 'kontak', label: 'Kontak', icon: Phone },
  { id: 'pesanan', label: 'Pesanan', icon: PackageCheck },
];

export function Navbar({
  activePage,
  onNavigate,
  cartCount,
  ordersCount,
  onOpenCart,
}: NavbarProps) {
  return (
    <>
      <header className="sticky top-0 z-40 bg-noir/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-serif text-xl md:text-2xl font-bold tracking-tight text-cream whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold rounded-sm"
          >
            JABUTAS
          </a>

          {/* Zone 2: Clean single-line text links (Desktop) */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold rounded-sm cursor-pointer ${
                    isActive ? 'text-gold font-semibold' : 'text-cream/80 hover:text-cream'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'pesanan' && ordersCount > 0 && (
                    <span className="ml-1.5 text-xs text-gold tabular-nums">({ordersCount})</span>
                  )}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-gold transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Buka tas belanja, ${cartCount} produk`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 md:py-2 rounded-lg bg-gold text-noir text-xs sm:text-sm font-semibold hover:bg-gold/90 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden xs:inline sm:inline">Tas Belanja</span>
              <span className="sm:hidden">Tas</span>
              <span className="tabular-nums font-mono text-xs px-1.5 py-0.5 rounded bg-noir/15">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom navigation bar pinned directly to viewport via portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <nav
            aria-label="Navigasi Seluler"
            className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-stretch gap-1 bg-surface/95 backdrop-blur-xl border-t border-muted/35 shadow-lg px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] transform-gpu touch-manipulation"
          >
            {MOBILE_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex-1 flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl transition-all active:scale-95 cursor-pointer min-h-[44px] ${
                    isActive
                      ? 'text-gold bg-gold/10'
                      : 'text-muted hover:text-gold active:bg-surface'
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-5 h-5" />
                    {item.id === 'pesanan' && ordersCount > 0 && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-gold text-noir text-[10px] font-mono font-bold flex items-center justify-center tabular-nums">
                        {ordersCount}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-semibold leading-none truncate max-w-full">
                    {item.label}
                  </span>
                  <span
                    className={`h-1 w-6 rounded-full transition-all ${
                      isActive ? 'bg-gold' : 'bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </nav>,
          document.body
        )}
    </>
  );
}

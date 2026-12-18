import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../data/products';
import { CartItem } from '../types';
import { formatRupiah } from '../utils/qris';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
  onBrowseCatalog: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  onBrowseCatalog,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Tas Belanja Jabutas"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-surface border-l border-border h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-gold" />
            <h2 className="font-serif text-xl font-bold text-cream">
              Tas Belanja ({totalUnits})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tas belanja"
            className="w-9 h-9 rounded-lg border border-border text-cream hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-6 py-3 bg-noir/60 border-b border-border space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-cream/90">
              {remainingForFreeShipping === 0
                ? 'Gratis ongkir reguler aktif untuk pesanan ini'
                : `Tambah ${formatRupiah(remainingForFreeShipping)} untuk gratis ongkir`}
            </span>
            <span className="font-mono text-gold tabular-nums">{freeShippingPercent}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-border overflow-hidden">
            <div
              className="h-full bg-gold transition-all duration-300"
              style={{ width: `${freeShippingPercent}%` }}
            />
          </div>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-xl border border-border bg-noir flex items-center justify-center text-muted">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-xl font-bold text-cream">Tas belanja masih kosong</p>
                <p className="text-sm text-muted max-w-xs">
                  Jelajahi 83 model tas Ulos handmade dan bayar langsung dengan QRIS atau Transfer
                  Bank.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalog();
                }}
                className="px-5 py-2.5 rounded-lg bg-gold text-noir text-sm font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
              >
                Lihat Koleksi Tas
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 pb-4 border-b border-border last:border-b-0"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-xl object-cover bg-noir border border-border shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-serif text-base font-bold text-cream truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-muted">
                        {item.product.badge} · {item.product.material}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.product.id)}
                      aria-label={`Hapus ${item.product.name}`}
                      className="text-muted hover:text-red-400 transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-border rounded-lg bg-noir">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, -1)}
                        aria-label={`Kurangi ${item.product.name}`}
                        className="w-7 h-7 flex items-center justify-center text-cream hover:text-gold transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-mono tabular-nums text-cream">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, 1)}
                        aria-label={`Tambah ${item.product.name}`}
                        className="w-7 h-7 flex items-center justify-center text-cream hover:text-gold transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-mono text-sm font-semibold text-gold tabular-nums">
                      {formatRupiah(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-noir/70 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted">Subtotal ({totalUnits} produk)</span>
                <span className="font-mono font-semibold text-cream tabular-nums">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              <p className="text-xs text-muted">
                Ongkos kirim &amp; kode promo dihitung pada langkah pembayaran.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClearCart}
                className="px-3.5 py-2.5 rounded-lg border border-border text-xs font-medium text-muted hover:text-cream hover:border-muted transition-colors cursor-pointer"
              >
                Kosongkan
              </button>
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gold text-noir text-sm font-semibold hover:bg-gold/90 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>Bayar via QRIS / Transfer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

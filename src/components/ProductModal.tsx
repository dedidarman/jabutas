import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, X, Zap } from 'lucide-react';
import { BRAND_INFO } from '../data/products';
import { Product } from '../types';
import { formatRupiah } from '../utils/qris';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onBuyNow: (product: Product, qty: number) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}: ProductModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const waText = encodeURIComponent(
    `Halo Jabutas, saya ingin bertanya stok & detail motif untuk "${product.name}" (${formatRupiah(
      product.price
    )}). Apakah masih tersedia?`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${product.name}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92dvh] overflow-y-auto bg-surface border border-border rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-lg bg-noir/80 border border-border text-cream flex items-center justify-center hover:border-gold hover:text-gold transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:col-span-6 bg-noir flex items-center justify-center p-4">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full aspect-[4/3] object-cover rounded-xl"
          />
        </div>

        <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-muted">
              <span>{product.badge}</span>
              <span aria-hidden="true">·</span>
              <span>{product.material}</span>
              {product.motifAccent && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{product.motifAccent}</span>
                </>
              )}
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
              {product.name}
            </h2>

            <p className="font-mono text-xl font-semibold text-gold tabular-nums">
              {formatRupiah(product.price)}
            </p>

            <p className="text-sm text-cream/85 leading-relaxed">{product.desc}</p>

            <div className="pt-2 border-t border-border text-xs text-muted space-y-1">
              <p>Produksi: Handmade Pengrajin Jabutas Medan</p>
              <p>Pembayaran: QRIS Instant &amp; Transfer Bank (BCA, Mandiri, BRI, BNI)</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted">Jumlah Pesanan</span>
              <div className="inline-flex items-center border border-border rounded-lg bg-noir">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="w-9 h-9 flex items-center justify-center text-cream hover:text-gold transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-mono tabular-nums text-cream">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Tambah jumlah"
                  className="w-9 h-9 flex items-center justify-center text-cream hover:text-gold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-noir text-cream text-sm font-semibold hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Tambah ke Tas</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onBuyNow(product, qty);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gold text-noir text-sm font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>Bayar Langsung</span>
              </button>
            </div>

            <a
              href={`${BRAND_INFO.whatsappUrl}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-border text-xs font-medium text-cream/85 hover:text-gold hover:border-gold/50 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Stok &amp; Motif via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

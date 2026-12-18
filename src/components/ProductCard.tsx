import { useState } from 'react';
import { Eye, Plus, ShoppingBag, Zap } from 'lucide-react';
import { Product } from '../types';
import { formatRupiah } from '../utils/qris';

interface ProductCardProps {
  product: Product;
  onZoom: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export function ProductCard({
  product,
  onZoom,
  onAddToCart,
  onBuyNow,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-surface rounded-2xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-200 flex flex-col hover:-translate-y-0.5">
      {/* Media frame */}
      <div className="relative aspect-[4/3] bg-noir overflow-hidden">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-surface to-noir">
            <ShoppingBag className="w-8 h-8 text-gold/70 mb-2" />
            <span className="font-serif text-lg font-semibold text-cream">{product.name}</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => onZoom(product)}
          aria-label={`Lihat detail ${product.name}`}
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-3 cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-noir/85 text-cream text-xs font-medium border border-border">
            <Eye className="w-3.5 h-3.5 text-gold" />
            Detail
          </span>
        </button>
      </div>

      {/* Card body: unboxed metadata -> title + tabular price -> description -> actions */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted">
            <span>{product.badge}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.material}</span>
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-xl font-bold text-cream leading-snug">
              {product.name}
            </h3>
            <span className="font-mono text-sm font-semibold text-gold tabular-nums whitespace-nowrap shrink-0">
              {formatRupiah(product.price)}
            </span>
          </div>

          <p className="text-sm text-muted leading-relaxed line-clamp-2">{product.desc}</p>
        </div>

        <div className="pt-3 border-t border-border grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 min-h-[44px] rounded-lg border border-border bg-noir/60 text-cream text-xs font-semibold hover:border-gold/60 hover:text-gold active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" />
            <span>Keranjang</span>
          </button>

          <button
            type="button"
            onClick={() => onBuyNow(product)}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 min-h-[44px] rounded-lg bg-gold text-noir text-xs font-semibold hover:bg-gold/90 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>Beli Langsung</span>
          </button>
        </div>
      </div>
    </article>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types';
import { ProductCard } from './ProductCard';

interface CatalogPageProps {
  initialCategory?: string;
  onZoomProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

type CategoryFilter = 'semua' | ProductCategory;
type SortOption = 'default' | 'price_asc' | 'price_desc' | 'name_asc';

const CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'semua', label: 'Semua (83)' },
  { id: 'handbag', label: 'Handbag' },
  { id: 'slingbag', label: 'Slingbag & Harian' },
  { id: 'aksesoris', label: 'Pouch & Aksesori' },
];

const PAGE_SIZE = 12;

export function CatalogPage({
  initialCategory,
  onZoomProduct,
  onAddToCart,
  onBuyNow,
}: CatalogPageProps) {
  const validInitial: CategoryFilter =
    initialCategory === 'handbag' ||
    initialCategory === 'slingbag' ||
    initialCategory === 'aksesoris'
      ? initialCategory
      : 'semua';

  const [category, setCategory] = useState<CategoryFilter>(validInitial);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (
      initialCategory === 'handbag' ||
      initialCategory === 'slingbag' ||
      initialCategory === 'aksesoris'
    ) {
      setCategory(initialCategory);
      setPage(1);
    }
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = category === 'semua' || p.category === category;
      const searchMatch =
        q === '' ||
        `${p.name} ${p.desc} ${p.material} ${p.badge} ${p.price}`.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    if (sortBy === 'price_asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name_asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [category, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const visibleProducts = filteredProducts.slice(startIdx, startIdx + PAGE_SIZE);

  const handleCategoryChange = (cat: CategoryFilter) => {
    setCategory(cat);
    setPage(1);
  };

  const handlePageChange = (next: number) => {
    if (next < 1 || next > totalPages) return;
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-surface min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">
            Katalog Karya Wastra
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-cream">
            Koleksi Produk Jabutas
          </h1>
          <p className="text-muted text-base">
            Setiap tas dibuat secara eksklusif menggunakan kombinasi tenun Ulos pilihan dengan
            material pelapis berkualitas tinggi. Pilih produk dan bayar langsung via QRIS atau
            Transfer Bank.
          </p>
        </div>

        {/* Category segmented controls + Search + Sort */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-gold text-noir'
                      : 'bg-noir text-cream/85 border border-border hover:border-gold/50'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl bg-noir border border-border">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                aria-label="Cari produk Jabutas"
                placeholder="Cari nama tas, motif Gorga/Sadum, atau harga..."
                className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-surface border border-border text-sm text-cream placeholder:text-muted/70 focus:outline-none focus:border-gold"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setPage(1);
                  }}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-cream p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <span className="text-xs text-muted tabular-nums">
                Menampilkan {filteredProducts.length === 0 ? 0 : startIdx + 1}–
                {Math.min(startIdx + PAGE_SIZE, filteredProducts.length)} dari{' '}
                {filteredProducts.length} produk
              </span>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setPage(1);
                }}
                aria-label="Urutkan produk"
                className="px-3 py-2 rounded-lg bg-surface border border-border text-xs font-medium text-cream focus:outline-none focus:border-gold"
              >
                <option value="default">Urutan Katalog</option>
                <option value="price_asc">Harga Terendah</option>
                <option value="price_desc">Harga Tertinggi</option>
                <option value="name_asc">Nama A–Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {visibleProducts.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-noir border border-border space-y-3">
            <p className="font-serif text-2xl font-bold text-cream">Produk tidak ditemukan</p>
            <p className="text-sm text-muted">
              Coba kata kunci lain atau tampilkan semua kategori koleksi Jabutas.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('semua');
                setSearchQuery('');
                setPage(1);
              }}
              className="px-5 py-2.5 rounded-lg bg-gold text-noir text-sm font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onZoom={onZoomProduct}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Halaman sebelumnya"
              className="w-10 h-10 rounded-lg border border-border bg-noir text-cream flex items-center justify-center hover:border-gold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handlePageChange(p)}
                aria-current={currentPage === p ? 'page' : undefined}
                className={`w-10 h-10 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-colors cursor-pointer ${
                  currentPage === p
                    ? 'bg-gold text-noir border-gold'
                    : 'bg-noir text-cream border-border hover:border-gold/50'
                }`}
              >
                {p}
              </button>
            ))}

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Halaman berikutnya"
              className="w-10 h-10 rounded-lg border border-border bg-noir text-cream flex items-center justify-center hover:border-gold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

import { FormEvent, useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, MessageCircle, QrCode, Star, Truck } from 'lucide-react';
import { FEATURED_PRODUCT_IDS, HERO_IMAGE, PRODUCTS } from '../data/products';
import { PageRoute, Product, Testimonial } from '../types';
import { ProductCard } from './ProductCard';

interface HomePageProps {
  testimonials: Testimonial[];
  onAddTestimonial: (t: Omit<Testimonial, 'id' | 'tanggal'>) => void;
  onNavigate: (page: PageRoute, hash?: string) => void;
  onZoomProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

const HERO_STATS = [
  { value: '2017', label: 'Tahun Berdiri' },
  { value: '83+', label: 'Model Tas Unik' },
  { value: '100%', label: 'Tenun Asli Lokal' },
];

export function HomePage({
  testimonials,
  onAddTestimonial,
  onNavigate,
  onZoomProduct,
  onAddToCart,
  onBuyNow,
}: HomePageProps) {
  const [nama, setNama] = useState('');
  const [kota, setKota] = useState('');
  const [rating, setRating] = useState('5');
  const [pesan, setPesan] = useState('');
  const [reviewStatus, setReviewStatus] = useState<string>('');

  const featuredProducts = FEATURED_PRODUCT_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !pesan.trim()) return;
    onAddTestimonial({
      nama: nama.trim(),
      kota: kota.trim() || 'Indonesia',
      rating: Number(rating) || 5,
      pesan: pesan.trim(),
    });
    setNama('');
    setKota('');
    setRating('5');
    setPesan('');
    setReviewStatus('Terima kasih. Ulasan Anda telah ditampilkan di halaman ini.');
    window.setTimeout(() => setReviewStatus(''), 4000);
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-20 border-b border-border ulos-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8">
              <div className="space-y-5 sm:space-y-6">
                <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gold">
                  Tenun Tak Terbatas · Berkelas Tanpa Batas
                </p>

                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-cream leading-[1.1] max-w-2xl">
                  JABUTAS: Tas Ulos Handmade Nusantara
                </h1>

                <p className="text-sm sm:text-lg text-muted leading-relaxed max-w-2xl">
                  Brand tas lokal Indonesia by Sabina Collection yang memadukan kain tenun Ulos
                  asli Medan dengan siluet modern. Pesan langsung melalui katalog dengan
                  pembayaran instan QRIS maupun Transfer Bank.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('produk')}
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg bg-gold text-noir font-semibold text-sm sm:text-base hover:bg-gold/90 active:scale-[0.98] transition-all cursor-pointer min-h-[44px]"
                  >
                    <span>Jelajahi Koleksi</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('about', 'sejarah')}
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg bg-surface text-cream border border-border font-semibold text-sm sm:text-base hover:border-gold/60 transition-colors cursor-pointer min-h-[44px]"
                  >
                    <span>Tentang Kain Tenun</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-8 border-t border-border max-w-lg">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-gold tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-[11px] sm:text-sm text-muted mt-1 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[320px] sm:min-h-[380px] aspect-[4/5] lg:aspect-auto rounded-2xl overflow-hidden border border-border bg-surface max-w-md mx-auto lg:max-w-none">
                <img
                  src={HERO_IMAGE}
                  alt="Koleksi Tas Etnik Handmade Ruca Bag Jabutas"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-5 sm:p-6 pt-16">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-1">
                    Wastra Tak Terbatas
                  </p>
                  <p className="text-xs sm:text-sm text-cream leading-relaxed">
                    &ldquo;Tas bukan hanya aksesoris, melainkan medium untuk bercerita tentang
                    budaya dan identitas bangsa.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection Grid */}
      <section className="py-20 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                Koleksi Terpilih
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream">
                Produk Favorit Pelanggan
              </h2>
              <p className="text-muted text-base">
                Model terlaris dari koleksi Jabutas yang siap dipesan langsung via QRIS dan
                Transfer Bank.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('produk')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-cream transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>Lihat Semua 83 Koleksi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onZoom={onZoomProduct}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Direct Payment & Fulfillment Trust Strip */}
      <section className="py-16 bg-noir border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-surface border border-border space-y-3">
              <QrCode className="w-6 h-6 text-gold" />
              <h3 className="font-serif text-xl font-bold text-cream">Pembayaran QRIS Instant</h3>
              <p className="text-sm text-muted leading-relaxed">
                Kode QRIS dinamis dibuat otomatis sesuai nominal pesanan Anda. Mendukung GoPay,
                OVO, DANA, ShopeePay, BCA Mobile, Livin&apos;, BRImo, dan BNI Mobile.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-border space-y-3">
              <Building2 className="w-6 h-6 text-gold" />
              <h3 className="font-serif text-xl font-bold text-cream">
                Transfer Bank Langsung
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Tersedia rekening resmi BCA, Mandiri, BRI, dan BNI atas nama Sabina Collection
                dilengkapi kode unik agar verifikasi mutasi berlangsung cepat.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-border space-y-3">
              <Truck className="w-6 h-6 text-gold" />
              <h3 className="font-serif text-xl font-bold text-cream">
                Gratis Ongkir &amp; Kirim Nasional
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Dikirim langsung dari Workshop Medan melalui JNE, J&amp;T, atau SiCepat. Gratis
                ongkir reguler untuk total belanja minimal Rp 500.000.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Testimoni Pelanggan */}
      <section className="py-20 bg-noir border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Testimoni Pelanggan
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream">
              Apa Kata Pelanggan Jabutas?
            </h2>
            <p className="text-muted text-base">
              Ulasan nyata dari pecinta wastra dan pelanggan oleh-oleh khas Medan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 6).map((item) => (
              <article
                key={item.id}
                className="bg-surface p-6 rounded-2xl border border-border flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <div className="flex items-center gap-0.5 text-gold" aria-label={`${item.rating} dari 5 bintang`}>
                      {Array.from({ length: 5 }, (_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < item.rating ? 'fill-gold text-gold' : 'text-border'
                          }`}
                        />
                      ))}
                    </div>
                    <span>{item.tanggal}</span>
                  </div>
                  <p className="text-cream/90 text-sm leading-relaxed">
                    &ldquo;{item.pesan}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                  <span className="font-serif font-bold text-sm text-cream">{item.nama}</span>
                  <span className="text-muted">{item.kota || 'Indonesia'}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Review form */}
          <div className="bg-surface rounded-2xl p-6 sm:p-10 border border-border max-w-2xl mx-auto space-y-5">
            <div>
              <h3 className="font-serif text-2xl font-bold text-cream">Kirim Ulasan Anda</h3>
              <p className="text-xs text-muted mt-1">
                Bagikan pengalaman Anda menggunakan tas tenun Jabutas.
              </p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama Anda"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
                />
                <input
                  type="text"
                  value={kota}
                  onChange={(e) => setKota(e.target.value)}
                  placeholder="Kota (opsional)"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
                />
                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  aria-label="Rating ulasan"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream focus:outline-none focus:border-gold"
                >
                  <option value="5">5 Bintang — Sangat Puas</option>
                  <option value="4">4 Bintang — Puas</option>
                  <option value="3">3 Bintang — Cukup</option>
                </select>
              </div>

              <textarea
                rows={3}
                required
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                placeholder="Tulis kesan Anda terhadap kualitas jahitan, motif Ulos, atau pengiriman..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-gold text-noir text-sm font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
                >
                  Kirim Ulasan
                </button>
                {reviewStatus && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-gold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{reviewStatus}</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 5. Custom Order CTA */}
      <section className="py-20 bg-surface text-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Siap Mempunyai Tas Wastra Khusus Anda?
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto">
            Kami melayani pembuatan tas custom sesuai desain, ukuran, dan motif kain yang Anda
            inginkan untuk hadiah pernikahan, souvenir korporat, maupun koleksi pribadi.
          </p>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('kontak')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-noir text-gold border border-border font-semibold text-sm sm:text-base hover:border-gold transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Konsultasi Custom Sekarang</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

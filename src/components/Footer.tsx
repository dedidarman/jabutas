import { BRAND_INFO } from '../data/products';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface text-cream pt-14 pb-24 md:pb-14 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-border">
          <div className="space-y-3">
            <span className="font-serif font-bold text-2xl text-cream tracking-tight block">
              JABUTAS
            </span>
            <p className="text-xs tracking-widest text-gold font-semibold uppercase">
              Wastra Tak Terbatas · Tenun Tak Terbatas
            </p>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              Tas Ulos handmade karya pengrajin lokal Medan sejak 2017. Memadukan warisan wastra
              Nusantara ke dalam gaya hidup modern.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-cream/85">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors underline underline-offset-4"
              >
                WhatsApp
              </a>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors underline underline-offset-4"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <a
                href={BRAND_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors underline underline-offset-4"
              >
                TikTok
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-cream text-sm tracking-wide">Navigasi Halaman</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about', 'sejarah')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Tentang Kami &amp; Sejarah Tenun
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about', 'visi-misi')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Visi &amp; Misi UMKM
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produk')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Katalog 83 Produk Tas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pesanan')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Lacak &amp; Bayar Pesanan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('kontak')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Hubungi Kami
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-cream text-sm tracking-wide">
              Koleksi &amp; Pembayaran Langsung
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produk', 'handbag')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Handbag Wastra · Aluna, Sheila, Haruka
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produk', 'slingbag')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Slingbag Harian · Ruca, Sora, Cylindria
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produk', 'aksesoris')}
                  className="hover:text-cream transition-colors cursor-pointer"
                >
                  Pouch &amp; Aksesori · Syal, Topi, Pouch Koin
                </button>
              </li>
            </ul>
            <p className="text-xs text-muted pt-2">
              Pembayaran langsung diterima melalui <strong className="text-cream">QRIS</strong>{' '}
              (semua e-wallet &amp; m-banking) serta <strong className="text-cream">Transfer Bank</strong>{' '}
              BCA, Mandiri, BRI, dan BNI.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted">
          <p>© 2026 Jabutas – Tas Ulos Handmade by Sabina Collection. Hak Cipta Dilindungi.</p>
          <p>Brand Tas Lokal Indonesia · Kota Medan, Sumatera Utara</p>
        </div>
      </div>
    </footer>
  );
}

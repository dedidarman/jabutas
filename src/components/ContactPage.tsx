import { FormEvent, useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '../data/products';

export function ContactPage() {
  const [nama, setNama] = useState('');
  const [waNumber, setWaNumber] = useState('');
  const [interestedProduct, setInterestedProduct] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !waNumber.trim() || !message.trim()) {
      setStatus({
        type: 'error',
        text: 'Nama, nomor WhatsApp, dan pesan wajib diisi.',
      });
      return;
    }

    const digits = waNumber.replace(/\D/g, '');
    if (!/^08\d{7,12}$/.test(digits) && !/^628\d{7,12}$/.test(digits)) {
      setStatus({
        type: 'error',
        text: 'Format nomor WhatsApp tidak valid. Contoh: 0812-3456-7890.',
      });
      return;
    }

    setStatus({
      type: 'success',
      text: 'Pesan Anda telah dicatat. Anda juga dapat langsung melanjutkan chat via WhatsApp di bawah.',
    });
  };

  const whatsappDirectLink = `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Halo Jabutas, saya ${nama || 'Pelanggan'}${
      interestedProduct ? ` tertarik dengan ${interestedProduct}` : ''
    }. ${message || 'Saya ingin menanyakan stok dan pemesanan custom.'}`
  )}`;

  return (
    <section className="py-16 bg-surface min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">Hubungi Kami</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-cream">
            Siap Melayani Anda
          </h1>
          <p className="text-muted text-base">
            Punya pertanyaan seputar ketersediaan motif Ulos, pemesanan grosir, atau pembuatan tas
            custom? Hubungi galeri kami di Medan atau kirim pesan di bawah ini.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Info Box */}
          <div className="lg:col-span-5 bg-noir text-cream p-8 rounded-2xl border border-border space-y-7">
            <div>
              <h2 className="font-serif text-2xl font-bold">Informasi Galeri &amp; Kontak</h2>
              <p className="text-muted text-sm mt-1">UMKM Jabutas By Sabina Collection</p>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-cream">Alamat Workshop &amp; Galeri</p>
                  <p className="text-muted mt-0.5 leading-relaxed">{BRAND_INFO.address}</p>
                  <a
                    href={BRAND_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-gold hover:underline mt-1"
                  >
                    <span>Buka Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-cream">Telepon &amp; WhatsApp</p>
                  <p className="text-muted mt-0.5">
                    {BRAND_INFO.whatsappDisplay} ({BRAND_INFO.hours})
                  </p>
                  <a
                    href={BRAND_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-gold hover:underline mt-1"
                  >
                    <span>Chat WhatsApp Langsung</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center text-gold shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-cream">Alamat Email</p>
                  <p className="text-muted mt-0.5">{BRAND_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-border space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                Media Sosial Resmi
              </p>
              <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-surface border border-border hover:border-gold text-cream transition-colors"
                >
                  WhatsApp Jabutas
                </a>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-surface border border-border hover:border-gold text-cream transition-colors"
                >
                  Instagram @sabina.collection
                </a>
                <a
                  href={BRAND_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-surface border border-border hover:border-gold text-cream transition-colors"
                >
                  TikTok @sabina.collection
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface border border-border text-xs text-muted leading-relaxed">
              <strong className="text-gold">Catatan:</strong> Kami menerima pesanan seluruh
              Indonesia via JNE/J&amp;T/SiCepat. Untuk custom order souvenir/korporat, minimal
              order 10 pcs dengan estimasi produksi 7–14 hari kerja.
            </div>
          </div>

          {/* Right: Direct Form */}
          <div className="lg:col-span-7 bg-noir p-8 rounded-2xl border border-border space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-cream">Kirim Pesan Langsung</h2>
              <p className="text-muted text-sm mt-1">
                Konsultasikan motif Ulos pilihan atau pesanan khusus Anda bersama tim Jabutas.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-nama" className="block text-xs font-medium text-muted mb-1.5">
                    Nama Lengkap *
                  </label>
                  <input
                    id="contact-nama"
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-border text-sm text-cream focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="contact-wa" className="block text-xs font-medium text-muted mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    id="contact-wa"
                    type="tel"
                    value={waNumber}
                    onChange={(e) => setWaNumber(e.target.value)}
                    placeholder="0812-3456-7890"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-border text-sm text-cream focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-product" className="block text-xs font-medium text-muted mb-1.5">
                  Tas yang Diminati (Opsional)
                </label>
                <select
                  id="contact-product"
                  value={interestedProduct}
                  onChange={(e) => setInterestedProduct(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-border text-sm text-cream focus:outline-none focus:border-gold"
                >
                  <option value="">Pilih model tas atau konsultasi custom...</option>
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} — {p.badge}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-medium text-muted mb-1.5">
                  Pesan / Detail Kebutuhan *
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan jumlah pesanan, pilihan warna/motif Ulos, atau pertanyaan Anda..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-border text-sm text-cream focus:outline-none focus:border-gold"
                />
              </div>

              {status && (
                <div
                  role="status"
                  className={`p-3.5 rounded-lg border text-xs flex items-start gap-2 ${
                    status.type === 'success'
                      ? 'bg-gold/10 border-gold/40 text-gold'
                      : 'bg-red-950/40 border-red-900/60 text-red-400'
                  }`}
                >
                  {status.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gold text-noir text-sm font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan</span>
                </button>

                <a
                  href={whatsappDirectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border bg-surface text-cream text-sm font-semibold hover:border-gold hover:text-gold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold" />
                  <span>Kirim Langsung via WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import { CheckCircle2, Compass, HeartHandshake, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import {
  HERO_IMAGE,
  MISSIONS,
  TEAM_MEMBERS,
  TENUN_REGIONS,
  WORKSHOP_IMAGE,
} from '../data/products';
import { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">
            Profil Perusahaan
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-cream">
            Tentang UMKM Jabutas
          </h1>
          <p className="text-muted text-base">
            Mengenal lebih dekat perjalanan kami dalam melestarikan warisan kain tenun Nusantara
            melalui inovasi produk fashion modern.
          </p>
        </div>

        {/* Deskripsi Toko */}
        <div
          id="deskripsi-toko"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-noir/60 p-6 sm:p-10 rounded-2xl border border-border"
        >
          <div className="lg:col-span-5 space-y-2">
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-noir border border-border">
              <img
                src={HERO_IMAGE}
                alt="Koleksi Tas Ulos Jabutas by Sabina Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-muted text-center italic">
              Jabutas by Sabina Collection · Kota Medan
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              Deskripsi Jabutas
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
              JABUTAS: Brand Tas Lokal dengan Jiwa Budaya
            </h2>
            <p className="text-muted leading-relaxed text-sm sm:text-base">
              JABUTAS merupakan brand tas lokal Indonesia yang berfokus pada pengembangan produk
              berbasis kain-kain tradisional Nusantara. Nama JABUTAS ini merupakan hasil rebranding
              dari Sabina Collection yang telah berdiri sejak 2017 dengan membawa visi menjadi
              brand tas lokal yang melestarikan kain tradisional agar tetap hidup dalam budaya
              Indonesia.
            </p>
            <p className="text-muted leading-relaxed text-sm sm:text-base">
              Melalui JABUTAS, kami mengajak masyarakat Indonesia untuk kembali mencintai dan
              menggunakan kain tradisional dalam kehidupan sehari-hari dengan cara yang lebih
              modern, stylish, dan berkelas. Setiap produk dibuat dengan ketelitian oleh pengrajin
              lokal yang memahami makna di balik setiap helai kain tenun.
            </p>
            <blockquote className="p-4 rounded-xl bg-surface border border-border italic text-cream/90 text-sm sm:text-base">
              &ldquo;Kami percaya bahwa tas bukan hanya aksesoris, melainkan medium untuk
              bercerita tentang budaya dan identitas bangsa.&rdquo;
            </blockquote>
          </div>
        </div>

        {/* Sejarah Kain Tenun */}
        <div
          id="sejarah"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-noir/60 p-6 sm:p-10 rounded-2xl border border-border"
        >
          <div className="lg:col-span-5 space-y-2 lg:sticky lg:top-24">
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-noir border border-border">
              <img
                src={WORKSHOP_IMAGE}
                alt="Proses penenunan kain Ulos tradisional menggunakan alat tenun bukan mesin"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-muted text-center italic">
              Pengrajin Tenun Wastra Tradisional Sumatera Utara
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                Sejarah &amp; Filosofi Kain Tenun
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
                Sejarah dan Ragam Kain Tenun Nusantara
              </h2>
              <p className="text-muted leading-relaxed text-sm sm:text-base">
                Kain tenun merupakan salah satu warisan budaya Indonesia yang memiliki nilai seni,
                sejarah, dan filosofi yang sangat tinggi. Kain ini dibuat melalui proses menyilangkan
                benang lungsi dan benang pakan menggunakan alat tenun tradisional hingga membentuk
                lembaran kain bermotif indah.
              </p>
            </div>

            <div className="space-y-4">
              {TENUN_REGIONS.map((region) => (
                <div
                  key={region.region}
                  className="bg-surface rounded-xl p-5 border border-border space-y-3"
                >
                  <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{region.region}</span>
                  </div>
                  <ul className="space-y-2.5 text-sm">
                    {region.items.map((item) => (
                      <li key={item.name} className="leading-relaxed">
                        <span className="font-semibold text-cream">{item.name}</span>{' '}
                        <span className="text-xs text-muted">({item.origin})</span>
                        <span className="text-muted"> — {item.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="text-muted leading-relaxed text-sm sm:text-base">
              Tradisi menenun telah ada sejak ratusan bahkan ribuan tahun lalu dan diwariskan
              secara turun-temurun dari Sumatera, Kalimantan, Sulawesi, Bali, hingga Nusa Tenggara.
              Jabutas merawat warisan tersebut agar tetap relevan untuk digunakan sehari-hari.
            </p>
          </div>
        </div>

        {/* Visi & Misi */}
        <div id="visi-misi" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-noir/60 border border-border p-8 rounded-2xl space-y-5">
            <div className="w-11 h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream">Visi Kami</h2>
              <p className="text-xs text-muted mt-1">Arah jangka panjang pengembangan Jabutas</p>
            </div>
            <p className="text-cream/90 text-sm sm:text-base leading-relaxed">
              Menjadikan Jabutas sebagai brand tas etnik modern yang mampu mengangkat nilai budaya
              Indonesia, khususnya kain tradisional lokal, ke dalam gaya hidup generasi masa kini.
              Jabutas hadir bukan hanya sebagai produk fashion, tetapi juga simbol kebanggaan
              terhadap warisan budaya lokal yang elegan dan relevan.
            </p>
          </div>

          <div className="bg-noir/60 border border-border p-8 rounded-2xl space-y-5">
            <div className="w-11 h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream">Misi Kami</h2>
              <p className="text-xs text-muted mt-1">Langkah nyata yang kami jalankan setiap hari</p>
            </div>
            <ul className="space-y-3 text-cream/90 text-sm leading-relaxed">
              {MISSIONS.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Struktur & Tim */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
              Struktur Organisasi &amp; Tim Pengrajin
            </h2>
            <p className="text-muted text-sm sm:text-base">
              Dikelola secara profesional dengan kolaborasi antara manajemen kreatif, pengrajin
              Medan, dan mitra penenun Sumatera Utara.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.initials}
                className="bg-noir/60 border border-border rounded-2xl p-6 text-center space-y-3"
              >
                <div className="w-16 h-16 rounded-full bg-gold/10 text-gold font-serif font-bold text-xl flex items-center justify-center mx-auto border border-gold/40">
                  {member.initials}
                </div>
                <p className="text-xs font-semibold text-gold">{member.role}</p>
                <h3 className="font-bold text-base text-cream">{member.name}</h3>
                <p className="text-xs text-muted leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-noir border border-gold/30 rounded-2xl p-8 sm:p-10 text-center space-y-5">
          <Sparkles className="w-7 h-7 text-gold mx-auto" />
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
            Ingin Mempunyai Tas Wastra Khusus?
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-xl mx-auto">
            Kami melayani custom order tas Ulos sesuai desain, ukuran, dan motif untuk souvenir
            pernikahan, korporat, maupun koleksi pribadi.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('produk')}
              className="px-6 py-3 rounded-lg bg-gold text-noir text-sm font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
            >
              Lihat Katalog Tas
            </button>
            <button
              type="button"
              onClick={() => onNavigate('kontak')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-cream text-sm font-semibold hover:border-gold transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-gold" />
              <span>Hubungi Workshop Medan</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { BankAccount, Product, ShippingMethod, Testimonial } from '../types';
import heroRucaImg from '../assets/images/hero_ruca_ulos_bag_1797593899988.jpg';
import harukaBagImg from '../assets/images/product_haruka_luxury_bag_1797593901888.jpg';
import sheilaBagImg from '../assets/images/product_sheila_handbag_1797593899923.jpg';
import soraBagImg from '../assets/images/product_sora_slingbag_1797593901679.jpg';
import pouchSetImg from '../assets/images/product_ulos_pouch_set_1797593900861.jpg';
import workshopTenunImg from '../assets/images/workshop_tenun_ulos_1797593901859.jpg';

export const BRAND_INFO = {
  name: 'JABUTAS',
  fullName: 'Jabutas · Tas Ulos Handmade by Sabina Collection',
  foundedYear: 2017,
  whatsappNumber: '628127392635',
  whatsappDisplay: '+62 812-7392-6635',
  whatsappUrl: 'https://wa.me/628127392635',
  email: 'jabutas.bysabina@gmail.com',
  address: 'Sabina Collection, Kota Medan, Sumatera Utara, Indonesia',
  hours: 'Senin – Sabtu, 09.00 – 18.00 WIB',
  instagramUrl: 'https://www.instagram.com/sabina.collection?igsh=NzNya204MWFpbnFw',
  tiktokUrl: 'https://www.tiktok.com/@sabina.collection?_r=1&_t=ZS-95X8nxxV3EA',
  mapsUrl: 'https://maps.app.goo.gl/jKTt8NzacVm7YgE18',
};

export const HERO_IMAGE = heroRucaImg;
export const WORKSHOP_IMAGE = workshopTenunImg;

export const FEATURED_PRODUCT_IDS = [29, 30, 11]; // RUCA BAG, SHEILA BAG, HARUKA BAG

export const FREE_SHIPPING_THRESHOLD = 500000;

export const PROMO_CODES: Record<string, { discountRate: number; label: string }> = {
  WASTRA10: { discountRate: 0.1, label: 'Diskon 10% Pelestari Wastra' },
  SABINA5: { discountRate: 0.05, label: 'Diskon 5% Pelanggan Setia' },
};

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 'jne_reg',
    name: 'JNE Reguler',
    eta: '2–4 hari kerja',
    cost: 25000,
    description: 'Pengiriman standar seluruh Indonesia dari Medan',
  },
  {
    id: 'jnt_exp',
    name: 'J&T Express',
    eta: '2–3 hari kerja',
    cost: 22000,
    description: 'Layanan cepat dengan pelacakan resi real-time',
  },
  {
    id: 'sicepat',
    name: 'SiCepat BEST',
    eta: '1–2 hari kerja',
    cost: 28000,
    description: 'Prioritas pengiriman ekspres antar kota',
  },
  {
    id: 'pickup_medan',
    name: 'Ambil di Galeri Medan',
    eta: 'Siap hari yang sama',
    cost: 0,
    description: 'Ambil langsung di Workshop Sabina Collection, Medan',
  },
];

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    code: 'BCA',
    name: 'Bank Central Asia (BCA)',
    accountNumber: '8001 2739 26',
    accountHolder: 'Sabina Collection / Jabutas',
    branch: 'KCU Medan',
    accentColor: '#3B82F6',
  },
  {
    code: 'MANDIRI',
    name: 'Bank Mandiri',
    accountNumber: '1060 0812 7392 6',
    accountHolder: 'Sabina Collection / Jabutas',
    branch: 'KC Medan Imam Bonjol',
    accentColor: '#F59E0B',
  },
  {
    code: 'BRI',
    name: 'Bank Rakyat Indonesia (BRI)',
    accountNumber: '0053 0104 7291 538',
    accountHolder: 'Sabina Collection / Jabutas',
    branch: 'KC Medan Putri Hijau',
    accentColor: '#2563EB',
  },
  {
    code: 'BNI',
    name: 'Bank Negara Indonesia (BNI)',
    accountNumber: '0812 7392 6350',
    accountHolder: 'Sabina Collection / Jabutas',
    branch: 'KC Medan Pemuda',
    accentColor: '#F97316',
  },
];

export const TENUN_REGIONS = [
  {
    region: 'Sumatera',
    items: [
      {
        name: 'Tenun Ulos',
        origin: 'Sumatera Utara',
        desc: 'Warna dominan merah, hitam, dan putih dengan motif geometris khas Batak. Digunakan dalam upacara adat sebagai simbol kasih sayang, doa, dan persatuan.',
      },
      {
        name: 'Songket Palembang',
        origin: 'Sumatera Selatan',
        desc: 'Benang emas atau perak yang ditenun membentuk motif mewah dan elegan. Digunakan pada acara pernikahan dan upacara adat.',
      },
    ],
  },
  {
    region: 'Jawa & Bali',
    items: [
      {
        name: 'Tenun Troso',
        origin: 'Jepara',
        desc: 'Motif modern dengan warna beragam, banyak digunakan untuk fashion kontemporer.',
      },
      {
        name: 'Tenun Endek',
        origin: 'Bali',
        desc: 'Motif artistik dan warna cerah untuk pakaian adat dan busana modern.',
      },
      {
        name: 'Tenun Gringsing',
        origin: 'Bali',
        desc: 'Tenun langka dengan teknik double ikat, dipercaya memiliki nilai spiritual.',
      },
    ],
  },
  {
    region: 'Nusa Tenggara & Kalimantan',
    items: [
      {
        name: 'Tenun Ikat',
        origin: 'Nusa Tenggara Timur',
        desc: 'Teknik ikat benang sebelum ditenun menghasilkan motif etnik unik dan penuh filosofi budaya.',
      },
      {
        name: 'Tenun Dayak',
        origin: 'Kalimantan',
        desc: 'Motif alam seperti burung enggang dan ukiran tradisional dengan warna tegas.',
      },
      {
        name: 'Tenun Sasak',
        origin: 'Lombok',
        desc: 'Motif sederhana namun elegan, dijadikan syal, sarung, dan kain dekorasi.',
      },
    ],
  },
];

export const MISSIONS = [
  'Menghadirkan desain tas berbahan kain tradisional yang modern, fungsional, dan mengikuti perkembangan tren fashion, sehingga dapat digunakan di berbagai aktivitas mulai dari kuliah, bekerja, hangout, hingga acara formal.',
  'Membangun kerja sama berkelanjutan dengan para pengrajin kain tradisional lokal sebagai bentuk dukungan terhadap pelestarian budaya sekaligus peningkatan kesejahteraan pengrajin tradisional.',
  'Mengangkat nilai dan filosofi di balik setiap motif kain tradisional lokal melalui produk yang kami hadirkan, sehingga setiap tas tidak hanya memiliki nilai estetika, tetapi juga cerita dan makna budaya.',
  'Mengutamakan kualitas bahan dan proses produksi yang detail untuk menciptakan produk yang tahan lama, nyaman digunakan, dan memiliki nilai pakai jangka panjang.',
  'Membangun brand yang dekat dengan generasi muda serta menciptakan komunitas yang bangga menggunakan produk lokal sebagai bagian dari identitas dan gaya hidup modern.',
];

export const TEAM_MEMBERS = [
  {
    initials: 'SC',
    role: 'Founder & Creative Director',
    name: 'Sri Dewi Yana',
    desc: 'Pendiri Sabina Collection sejak 2017 yang merancang kurasi motif kain Ulos serta menjaga standar kualitas setiap koleksi Jabutas.',
  },
  {
    initials: 'KP',
    role: 'Kepala Produksi & Pola',
    name: 'Tim Pengrajin Medan',
    desc: 'Bertanggung jawab atas pemotongan pola presisi, perakitan struktur tas, dan quality control jahitan tangan.',
  },
  {
    initials: 'MP',
    role: 'Mitra Penenun Wastra',
    name: 'Sentra Tenun Sumut',
    desc: 'Pemasok lembaran kain Ulos Ragihotang, Sadum, dan tenun tradisional asli yang ditenun menggunakan alat tenun bukan mesin.',
  },
  {
    initials: 'DM',
    role: 'Digital Marketing & CS',
    name: 'Tim Pemasaran Digital',
    desc: 'Mengelola katalog online, layanan konsultasi pesanan custom, verifikasi pembayaran, serta pengiriman ke seluruh Indonesia.',
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    nama: 'Nadia Hutabarat',
    kota: 'Jakarta Selatan',
    rating: 5,
    pesan: 'Sheila Bag-nya kokoh sekali dipakai ke kantor. Motif Ulos-nya rapi dan langsung jadi pusat perhatian saat rapat dengan klien.',
    tanggal: '12 Nov 2026',
    produk: 'SHEILA BAG',
  },
  {
    id: 't-2',
    nama: 'Rina Siregar',
    kota: 'Medan',
    rating: 5,
    pesan: 'Pesan Ruca Bag dan pouch koin untuk oleh-oleh keluarga. Pembayaran pakai QRIS langsung beres, pengemasan rapi dan aman.',
    tanggal: '28 Nov 2026',
    produk: 'RUCA BAG',
  },
  {
    id: 't-3',
    nama: 'Clara Wijaya',
    kota: 'Surabaya',
    rating: 5,
    pesan: 'Haruka Bag kualitasnya setara butik premium. Tenun Ulos Sadum asli terasa tebal dan elegan untuk kondangan maupun acara resmi.',
    tanggal: '09 Des 2026',
    produk: 'HARUKA BAG',
  },
];

export const PRODUCTS: Product[] = [
  {
    "id": 1,
    "name": "ALUNA BAG",
    "category": "handbag",
    "price": 300000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Aluna Bag memadukan keindahan motif Tenun Ulos Sadum dengan siluet tas tangan klasik yang tegas dan berkelas. Cocok untuk acara pesta maupun pertemuan resmi.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 2,
    "name": "AYYA BAG",
    "category": "slingbag",
    "price": 150000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Ayya Bag hadir dengan desain selempang minimalis yang cocok untuk aktivitas harian. Ringan dan nyaman dipakai kapan saja.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 3,
    "name": "ALORA BAG",
    "category": "slingbag",
    "price": 55000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Alora Bag merupakan pilihan hemat dengan kualitas tenun Ulos asli. Cocok sebagai tas pendamping sehari-hari.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 4,
    "name": "BIGGY BAG",
    "category": "handbag",
    "price": 200000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Biggy Bag hadir dengan ukuran besar yang mampu menampung kebutuhan Anda dengan nyaman. Desain kasual dengan sentuhan etnik.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 5,
    "name": "CLARISSA BAG",
    "category": "handbag",
    "price": 75000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Clarissa Bag menawarkan gaya shoulder bag minimalis yang ringan dan nyaman. Setiap sudut dijahit dengan detail presisi oleh pengrajin lokal.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 6,
    "name": "CYLINDRIA BAG",
    "category": "slingbag",
    "price": 175000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Cylindria Bag hadir dengan bentuk silinder yang unik dan modern. Cocok untuk mereka yang ingin tampil berbeda dengan gaya etnik.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 7,
    "name": "DARA BAG",
    "category": "handbag",
    "price": 300000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Dara Bag merupakan tas tangan elegan dengan desain klasik. Tepat untuk acara formal dan kancah fashion modern.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 8,
    "name": "FOLDIE BAG",
    "category": "slingbag",
    "price": 50000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Foldie Bag bisa dilipat dengan mudah, praktis untuk dibawa kemana saja. Desain multifungsi dengan bahan tenun berkualitas.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 9,
    "name": "GRIPA BAG",
    "category": "slingbag",
    "price": 200000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Gripa Bag dirancang untuk genggaman yang nyaman dengan motif Ulos yang khas. Cocok untuk gaya kasual dan hangout.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 10,
    "name": "GRIPA NEW BAG",
    "category": "slingbag",
    "price": 200000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Versi terbaru dari Gripa Bag dengan desain yang diperbarui. Tetap mempertahankan esensi tenun Ulos asli.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 11,
    "name": "HARUKA BAG",
    "category": "handbag",
    "price": 350000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Haruka Bag hadir dengan desain premium yang mencerminkan keanggunan dan kesan mewah. Tepat untuk acara formal.",
    "motifAccent": "Merah Sadum"
  },
  {
    "id": 12,
    "name": "HIBY BAG",
    "category": "slingbag",
    "price": 225000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Hiby Bag hadir dengan desain selempang yang stylish dan modern. Cocok untuk gaya hidup muda yang dinamis.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 13,
    "name": "KAYLA BAG",
    "category": "handbag",
    "price": 250000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Kayla Bag menawarkan desain tas tangan yang elegan dengan motif Ulos yang indah. Cocok untuk segala acara.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 14,
    "name": "LAYA BAG",
    "category": "slingbag",
    "price": 225000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Laya Bag cocok sebagai tas selempang harian dengan desain yang praktis dan elegan. Tersedia berbagai motif Ulos.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 15,
    "name": "LAULI BAG",
    "category": "slingbag",
    "price": 125000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Lauli Bag hadir dengan desain cantik dan feminine. Cocok untuk wanita yang ingin tampil stylish dengan sentuhan etnik.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 16,
    "name": "LIFY BAG",
    "category": "slingbag",
    "price": 65000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Lify Bag merupakan pilihan terjangkau dengan kualitas tenun Ulos asli. Cocok untuk tas pendamping sehari-hari.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 17,
    "name": "LILY BAG",
    "category": "slingbag",
    "price": 250000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Lily Bag menawarkan desain selempang yang cantik dan elegan. Tepat untuk acara semi-formal dan hangout.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 18,
    "name": "LOKA BAG",
    "category": "slingbag",
    "price": 175000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Loka Bag hadir dengan desain unik dan modern. Cocok untuk mereka yang ingin mencoba gaya etnik yang berbeda.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 19,
    "name": "LUCY BAG",
    "category": "slingbag",
    "price": 200000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Lucy Bag dirancang dengan sentuhan feminin dan elegan. Cocok untuk berbagai acara dengan gaya etnik modern.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 20,
    "name": "LULU BAG",
    "category": "handbag",
    "price": 150000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Lulu Bag merupakan tas tangan cantik dengan motif Ulos asli. Tepat untuk kancah fashion sehari-hari.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 21,
    "name": "LUNA BAG",
    "category": "handbag",
    "price": 250000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Luna Bag hadir dengan desain cantik dan elegan. Cocok untuk acara formal maupun kancah fashion modern.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 22,
    "name": "MARISA",
    "category": "aksesoris",
    "price": 2000000,
    "image": pouchSetImg,
    "badge": "Aksesori",
    "material": "Tenun Ulos",
    "desc": "Marisa merupakan produk premium dengan desain eksklusif. Tersedia dalam jumlah terbatas.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 23,
    "name": "MAYA BAG",
    "category": "handbag",
    "price": 300000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Maya Bag menawarkan desain tas tangan elegan dengan motif Ulos yang indah. Cocok untuk segala acara formal.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 24,
    "name": "NARA BAG",
    "category": "handbag",
    "price": 225000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Nara Bag hadir dengan desain cantik dan praktis. Cocok untuk tas pendamping sehari-hari dengan sentuhan etnik.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 25,
    "name": "NOAH BAG",
    "category": "slingbag",
    "price": 125000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Noah Bag merupakan tas selempang sederhana namun elegan. Cocok untuk aktivitas harian dan kuliah.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 26,
    "name": "NOAH NEW BAG",
    "category": "slingbag",
    "price": 125000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Versi terbaru dari Noah Bag dengan desain yang diperbarui. Tetap mempertahankan kualitas tenun Ulos asli.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 27,
    "name": "OVILIA BAG",
    "category": "slingbag",
    "price": 200000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Ovilia Bag menawarkan desain selempang yang stylish dan modern. Cocok untuk gaya hidup muda yang dinamis.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 28,
    "name": "POUCH",
    "category": "aksesoris",
    "price": 25000,
    "image": pouchSetImg,
    "badge": "Pouch",
    "material": "Tenun Ulos",
    "desc": "Pouch kecil berbahan kain Ulos asli. Cocok untuk menyimpan kosmetik, kartu, dan uang tunai dengan praktis.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 29,
    "name": "RUCA BAG",
    "category": "slingbag",
    "price": 250000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos Ragihotang",
    "desc": "Ruca Bag dirancang khusus bagi generasi muda yang menginginkan tas selempang ringkas dengan sentuhan etnik kontemporer.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 30,
    "name": "SHEILA BAG",
    "category": "handbag",
    "price": 300000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos & Kanvas Tebal",
    "desc": "Sheila Bag hadir dengan struktur bodi kokoh yang mampu menampung kebutuhan kerja dengan rapi. Perpaduan warna hitam elegan dan motif Ulos Batak.",
    "motifAccent": "Arang & Emas"
  },
  {
    "id": 31,
    "name": "SOFIA BAG",
    "category": "handbag",
    "price": 285000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Sofia Bag menawarkan desain tas tangan elegan dengan motif Ulos yang indah. Cocok untuk acara formal dan kancah fashion.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 32,
    "name": "TARA BAG",
    "category": "handbag",
    "price": 300000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Tara Bag hadir dengan desain cantik dan elegan. Cocok untuk berbagai acara dengan sentuhan etnik modern.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 33,
    "name": "TER A BAG",
    "category": "slingbag",
    "price": 175000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Tera Bag merupakan tas selempang praktis dengan desain sederhana. Cocok untuk aktivitas harian dan kuliah.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 34,
    "name": "TIFFANY BAG",
    "category": "slingbag",
    "price": 350000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Tiffany Bag menawarkan desain selempang premium yang mencerminkan keanggunan dan kesan mewah.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 35,
    "name": "TIARA BAG",
    "category": "slingbag",
    "price": 250000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Tiara Bag dirancang dengan sentuhan feminin dan elegan. Cocok untuk wanita yang ingin tampil stylish.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 36,
    "name": "WINI BAG",
    "category": "slingbag",
    "price": 125000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Wini Bag hadir dengan desain cantik dan praktis. Cocok untuk tas pendamping sehari-hari dengan sentuhan etnik.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 37,
    "name": "ZALEA BAG",
    "category": "handbag",
    "price": 175000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Zalea Bag menawarkan desain tas tangan elegan dengan motif Ulos asli. Cocok untuk segala acara formal.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 38,
    "name": "ZIA",
    "category": "aksesoris",
    "price": 20000,
    "image": pouchSetImg,
    "badge": "Aksesori",
    "material": "Tenun Ulos",
    "desc": "Zia merupakan aksesori kecil berbahan kain Ulos asli. Cocok untuk hanger dan cenderamata khas Medan.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 39,
    "name": "ALORA BAG BARU",
    "category": "handbag",
    "price": 285000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Alora Bag hadir dengan desain elegan yang memadukan motif Ulos tradisional dengan siluet modern. Cocok untuk segala acara.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 40,
    "name": "AQUA LUMI TOTE",
    "category": "handbag",
    "price": 320000,
    "image": soraBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Aqua Lumi Tote menawarkan ruang yang luas dengan desain tote bag yang stylish. Motif Ulos segar untuk penampilan harian.",
    "motifAccent": "Indigo Wastra"
  },
  {
    "id": 41,
    "name": "ARKA LUMI TOTE",
    "category": "handbag",
    "price": 320000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Arka Lumi Tote hadir dengan warna-warna cerah khas koleksi Lumi. Tote bag praktis untuk aktivitas sehari-hari.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 42,
    "name": "ARUNIKA BAG",
    "category": "handbag",
    "price": 295000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Arunika Bag memadukan keanggunan motif Ulos dengan desain tas tangan yang kokoh dan fungsional.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 43,
    "name": "AYARA BAG",
    "category": "handbag",
    "price": 275000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Ayara Bag dirancang dengan sentuhan feminin yang elegan. Cocok untuk acara formal maupun santai.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 44,
    "name": "BAHARI PESONA NUSANTARA",
    "category": "handbag",
    "price": 350000,
    "image": soraBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Bahari dari koleksi Pesona Nusantara menampilkan keindahan tenun dengan nuansa laut yang menenangkan.",
    "motifAccent": "Indigo Wastra"
  },
  {
    "id": 45,
    "name": "BERRY GORGA BAG",
    "category": "handbag",
    "price": 310000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos Gorga",
    "desc": "Berry Gorga Bag hadir dengan motif Gorga khas Batak dalam nuansa berry yang memikat dan berkelas.",
    "motifAccent": "Merah Sadum"
  },
  {
    "id": 46,
    "name": "BINTANG SORA SLING BAG",
    "category": "slingbag",
    "price": 245000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Bintang Sora Sling Bag dari koleksi Sora dengan desain selempang ringkas dan motif bintang yang unik.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 47,
    "name": "CLASSIC MAROON LARASATI",
    "category": "handbag",
    "price": 330000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Classic Maroon dari koleksi Larasati menampilkan warna maroon klasik yang elegan dan timeless.",
    "motifAccent": "Merah Sadum"
  },
  {
    "id": 48,
    "name": "CLYNDRIA BAG BARU",
    "category": "slingbag",
    "price": 185000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Cylindria Bag versi baru dengan bentuk silinder yang ikonik. Desain unik untuk gaya etnik kontemporer.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 49,
    "name": "ELVARA BAG",
    "category": "handbag",
    "price": 290000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Elvara Bag hadir dengan desain tas tangan yang anggun. Perpaduan sempurna antara tradisi dan modernitas.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 50,
    "name": "ETHNIC STRIPE LARASATI",
    "category": "handbag",
    "price": 315000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Ethnic Stripe dari koleksi Larasati menampilkan corak etnik strip yang khas dan penuh karakter.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 51,
    "name": "HERITAGA LARASATI",
    "category": "handbag",
    "price": 340000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Heritaga Larasati mengusung konsep warisan budaya dengan desain tas yang megah dan penuh makna.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 52,
    "name": "KARSA BAG",
    "category": "handbag",
    "price": 265000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Karsa Bag menawarkan desain minimalis fungsional dengan kualitas tenun Ulos asli yang premium.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 53,
    "name": "LAVELLE BOTTLE BAG",
    "category": "handbag",
    "price": 220000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Lavelle Bottle Bag dirancang khusus untuk membawa botol minum dengan gaya. Praktis dan stylish.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 54,
    "name": "LIVIA BAG",
    "category": "handbag",
    "price": 275000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Livia Bag hadir dengan siluet yang ramping dan elegan. Cocok untuk wanita karir modern.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 55,
    "name": "LOCA POUCH",
    "category": "aksesoris",
    "price": 45000,
    "image": pouchSetImg,
    "badge": "Pouch",
    "material": "Tenun Ulos",
    "desc": "Loca Pouch ukuran kecil yang praktis untuk menyimpan koin, kartu, atau kosmetik kecil.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 56,
    "name": "LOKA LUMI TOTE",
    "category": "handbag",
    "price": 300000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Loka Lumi Tote dari koleksi Lumi dengan warna-warna cerah. Tote bag ringan untuk aktivitas harian.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 57,
    "name": "LUNA BAG BARU",
    "category": "handbag",
    "price": 280000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Luna Bag versi baru dengan desain yang diperbarui. Tetap mempertahankan keanggunan motif Ulos.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 58,
    "name": "MARAWA PESONA NUSANTARA",
    "category": "handbag",
    "price": 350000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Marawa dari koleksi Pesona Nusantara menampilkan keindahan tenun dengan nuansa yang mistis dan memikat.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 59,
    "name": "MARAYA BAG",
    "category": "handbag",
    "price": 320000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Maraya Bag hadir dengan desain yang megah dan elegan. Cocok untuk acara formal dan kancah khusus.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 60,
    "name": "NILA PUSPA GORGA BAG",
    "category": "handbag",
    "price": 315000,
    "image": soraBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos Gorga",
    "desc": "Nila Puspa Gorga Bag memadukan motif Gorga tradisional dengan nuansa warna nila yang menenangkan.",
    "motifAccent": "Indigo Wastra"
  },
  {
    "id": 61,
    "name": "NOAH BAG BARU",
    "category": "slingbag",
    "price": 135000,
    "image": heroRucaImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Noah Bag versi baru dengan desain selempang yang sederhana namun penuh gaya.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 62,
    "name": "NOIR GORGA BAG",
    "category": "handbag",
    "price": 335000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos Gorga",
    "desc": "Noir Gorga Bag menghadirkan kesan mewah dengan warna hitam elegan dan motif Gorga yang kontras.",
    "motifAccent": "Arang & Emas"
  },
  {
    "id": 63,
    "name": "PADI SURABAYA SLING BAG",
    "category": "slingbag",
    "price": 215000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Padi Surabaya Sling Bag terinspirasi dari kota pahlawan. Desain selempang yang tangguh dan stylish.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 64,
    "name": "POUCH KOIN",
    "category": "aksesoris",
    "price": 35000,
    "image": pouchSetImg,
    "badge": "Pouch",
    "material": "Tenun Ulos",
    "desc": "Pouch Koin ukuran mini yang praktis untuk uang koin dan aksesoris kecil lainnya.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 65,
    "name": "RIMBA LUMI TOTE",
    "category": "handbag",
    "price": 310000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Rimba Lumi Tote dengan nuansa alam yang kaya. Tote bag yang cocok untuk pecinta alam dan budaya.",
    "motifAccent": "Zamrud Hutan"
  },
  {
    "id": 66,
    "name": "ROYAL BLUE LARASATI",
    "category": "handbag",
    "price": 340000,
    "image": soraBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Royal Blue dari koleksi Larasati memancarkan keanggunan dengan warna biru könig yang megah.",
    "motifAccent": "Indigo Wastra"
  },
  {
    "id": 67,
    "name": "SADUM PESONA NUSANTARA",
    "category": "handbag",
    "price": 360000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos Sadum",
    "desc": "Sadum Pesona Nusantara menampilkan tenun Ulos Sadum asli dengan kualitas premium dan makna mendalam.",
    "motifAccent": "Merah Sadum"
  },
  {
    "id": 68,
    "name": "SENJA SORA SLING BAG",
    "category": "slingbag",
    "price": 255000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Senja Sora Sling Bag dengan nuansa senja yang hangat. Selempang ringkas untuk gaya santai berkelas.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 69,
    "name": "SHEILA BAG BARU",
    "category": "handbag",
    "price": 310000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos & Kanvas Tebal",
    "desc": "Sheila Bag versi baru dengan struktur bodi kokoh. Perpaduan hitam elegan dan motif Ulos Batak.",
    "motifAccent": "Arang & Emas"
  },
  {
    "id": 70,
    "name": "SHOPPING BAG",
    "category": "aksesoris",
    "price": 85000,
    "image": pouchSetImg,
    "badge": "Aksesori",
    "material": "Tenun Ulos",
    "desc": "Shopping Bag berbahan tenun Ulos yang kuat dan stylish. Teman belanja yang ramah lingkungan.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 71,
    "name": "SIENA LUMI TOTE",
    "category": "handbag",
    "price": 305000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Siena Lumi Tote dari koleksi Lumi dengan warna hangat. Desain tote bag yang fungsional dan indah.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 72,
    "name": "SIENNA BOX BAG",
    "category": "handbag",
    "price": 325000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Sienna Box Bag dengan struktur berbentuk kotak yang unik. Modern, fungsional, dan penuh gaya.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 73,
    "name": "SOR TALI",
    "category": "aksesoris",
    "price": 55000,
    "image": pouchSetImg,
    "badge": "Aksesori",
    "material": "Tenun Ulos",
    "desc": "Sor Tali aksesori unik berbahan tenun Ulos. Cocok sebagai gantungan kunci atau hanger tas.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 74,
    "name": "SYAL",
    "category": "aksesoris",
    "price": 120000,
    "image": pouchSetImg,
    "badge": "Aksesori",
    "material": "Tenun Ulos",
    "desc": "Syal berbahan tenun Ulos asli yang hangat dan stylish. Pelengkap fashion untuk musim dingin.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 75,
    "name": "TERRACOTTA GORGA BAG",
    "category": "handbag",
    "price": 315000,
    "image": sheilaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos Gorga",
    "desc": "Terracotta Gorga Bag dengan warna terracotta yang hangat dan motif Gorga khas Batak yang kaya.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 76,
    "name": "TIRTA SORA SLING BAG",
    "category": "slingbag",
    "price": 250000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Tirta Sora Sling Bag terinspirasi dari air. Selempang dengan motif yang mengalir dan menenangkan.",
    "motifAccent": "Indigo Wastra"
  },
  {
    "id": 77,
    "name": "TOPI",
    "category": "aksesoris",
    "price": 75000,
    "image": pouchSetImg,
    "badge": "Aksesori",
    "material": "Tenun Ulos",
    "desc": "Topi berbahan tenun Ulos yang unik dan stylish. Pelindung matahari dengan sentuhan budaya.",
    "motifAccent": "Ulos Tradisional"
  },
  {
    "id": 78,
    "name": "VELOURA BLUE",
    "category": "handbag",
    "price": 330000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Veloura Blue menghadirkan kelembutan velvet dengan kilau tenun Ulos. Warna biru yang memukau.",
    "motifAccent": "Indigo Wastra"
  },
  {
    "id": 79,
    "name": "VELOURA MAROON",
    "category": "handbag",
    "price": 330000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Veloura Maroon dengan nuansa maroon yang klasik dan elegan. Perpaduan tekstur premium dan budaya.",
    "motifAccent": "Merah Sadum"
  },
  {
    "id": 80,
    "name": "ZAMRUD SORA SLING BAG",
    "category": "slingbag",
    "price": 260000,
    "image": soraBagImg,
    "badge": "Slingbag",
    "material": "Tenun Ulos",
    "desc": "Zamrud Sora Sling Bag dengan warna zamrud yang megah. Selempang premium dari koleksi Sora.",
    "motifAccent": "Zamrud Hutan"
  },
  {
    "id": 81,
    "name": "ZAVELLE BLACK",
    "category": "handbag",
    "price": 345000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Zavelle Black dengan warna hitam total yang misterius dan megah. Tas tangan premium untuk kenampakan formal.",
    "motifAccent": "Merah Sadum"
  },
  {
    "id": 82,
    "name": "ZAVELLE BLUE",
    "category": "handbag",
    "price": 345000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Zavelle Blue memadukan keanggunan biru dengan tekstur tenun Ulos. Desain eksklusif untuk kolektor.",
    "motifAccent": "Indigo Wastra"
  },
  {
    "id": 83,
    "name": "ZAVELLE MAROON",
    "category": "handbag",
    "price": 345000,
    "image": harukaBagImg,
    "badge": "Handbag",
    "material": "Tenun Ulos",
    "desc": "Zavelle Maroon hadir dengan warna maroon yang kaya dan dalam. Tas tangan mewah berbahan tenun asli.",
    "motifAccent": "Merah Sadum"
  }
];

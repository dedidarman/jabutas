import { Building2, CheckCircle2, Clock, ExternalLink, PackageCheck, QrCode } from 'lucide-react';
import { BRAND_INFO } from '../data/products';
import { OrderRecord, OrderStatus, PageRoute } from '../types';
import { formatRupiah } from '../utils/qris';

interface OrdersPageProps {
  orders: OrderRecord[];
  onResumePayment: (order: OrderRecord) => void;
  onNavigate: (page: PageRoute) => void;
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending_payment: 'Menunggu Pembayaran',
  verifying: 'Menunggu Verifikasi',
  paid: 'Lunas · Terverifikasi',
  processing: 'Sedang Dikemas',
};

export function OrdersPage({ orders, onResumePayment, onNavigate }: OrdersPageProps) {
  return (
    <section className="py-16 bg-surface min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Transaksi Langsung
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-cream">
              Riwayat &amp; Status Pesanan
            </h1>
            <p className="text-sm text-muted">
              Lanjutkan pembayaran QRIS / Transfer Bank yang tertunda atau lihat struk digital
              Anda.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('produk')}
            className="px-5 py-2.5 rounded-lg bg-gold text-noir text-xs sm:text-sm font-semibold hover:bg-gold/90 transition-colors self-start cursor-pointer"
          >
            Belanja Lagi
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="p-12 rounded-2xl bg-noir border border-border text-center space-y-4">
            <PackageCheck className="w-10 h-10 text-muted mx-auto" />
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-bold text-cream">
                Belum Ada Pesanan Tersimpan
              </h2>
              <p className="text-sm text-muted max-w-md mx-auto">
                Pilih tas favorit Anda dari katalog dan lakukan pembayaran langsung menggunakan
                QRIS atau Transfer Bank.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('produk')}
              className="px-6 py-2.5 rounded-lg bg-gold text-noir text-sm font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
            >
              Buka Katalog Koleksi
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const isPaid = order.status === 'paid' || order.status === 'processing';
              const isPending = order.status === 'pending_payment';
              return (
                <article
                  key={order.id}
                  className="p-6 rounded-2xl bg-noir border border-border space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span className="font-mono font-semibold text-cream">{order.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {new Date(order.createdAt).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <p className="text-xs text-muted">
                        Penerima: <span className="text-cream">{order.customer.fullName}</span> ·{' '}
                        {order.shippingMethod.name}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
                      {isPaid ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Clock className="w-4 h-4 text-gold" />
                      )}
                      <span className={isPaid ? 'text-emerald-400' : 'text-gold'}>
                        {STATUS_LABELS[order.status]}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    {order.items.map((item) => (
                      <div key={item.product.id} className="flex justify-between gap-3">
                        <span className="text-cream/90">
                          {item.product.name} × {item.quantity}
                        </span>
                        <span className="font-mono text-cream tabular-nums">
                          {formatRupiah(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-muted">
                      {order.paymentMethod === 'qris' ? (
                        <QrCode className="w-4 h-4 text-gold" />
                      ) : (
                        <Building2 className="w-4 h-4 text-gold" />
                      )}
                      <span>
                        {order.paymentMethod === 'qris'
                          ? 'QRIS Instant'
                          : `Transfer Bank ${order.selectedBank || 'BCA'}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-bold text-sm text-gold tabular-nums">
                        {formatRupiah(order.totalAmount)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onResumePayment(order)}
                        className="px-4 py-2 rounded-lg bg-gold text-noir text-xs font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
                      >
                        {isPending ? 'Bayar Sekarang' : 'Lihat Struk & Detail'}
                      </button>

                      <a
                        href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
                          `Halo Jabutas, saya ingin menanyakan status pesanan ${order.id} (${formatRupiah(
                            order.totalAmount
                          )}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border text-xs font-medium text-cream hover:border-gold hover:text-gold transition-colors"
                      >
                        <span>Hubungi CS</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

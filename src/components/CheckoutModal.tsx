import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  QrCode,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  BANK_ACCOUNTS,
  BRAND_INFO,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  SHIPPING_METHODS,
} from '../data/products';
import {
  BankCode,
  CartItem,
  CustomerDetails,
  OrderRecord,
  PaymentMethodType,
  ShippingMethodId,
} from '../types';
import {
  buildDynamicQrisPayload,
  formatRupiah,
  OFFICIAL_QRIS_IMAGE,
  OFFICIAL_QRIS_META,
  PAYMENT_TIMEOUT_SECONDS,
} from '../utils/qris';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  existingOrder?: OrderRecord | null;
  onClose: () => void;
  onOrderCreated: (order: OrderRecord) => void;
  onOrderUpdated: (order: OrderRecord) => void;
  onClearCartAfterOrder: () => void;
  onGoToOrders: () => void;
}

type CheckoutStep = 'shipping' | 'payment' | 'receipt';

export function CheckoutModal({
  isOpen,
  items,
  existingOrder = null,
  onClose,
  onOrderCreated,
  onOrderUpdated,
  onClearCartAfterOrder,
  onGoToOrders,
}: CheckoutModalProps) {
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    whatsapp: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });
  const [shippingId, setShippingId] = useState<ShippingMethodId>('jne_reg');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [promoMessage, setPromoMessage] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('qris');
  const [selectedBank, setSelectedBank] = useState<BankCode>('BCA');
  const [formError, setFormError] = useState('');

  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);
  const [qrisDataUrl, setQrisDataUrl] = useState<string>('');
  const [showOriginalQris, setShowOriginalQris] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(PAYMENT_TIMEOUT_SECONDS);
  const [copiedKey, setCopiedKey] = useState<string>('');
  const [senderName, setSenderName] = useState('');
  const [referenceNote, setReferenceNote] = useState('');
  const [proofName, setProofName] = useState('');
  const [proofPreview, setProofPreview] = useState('');

  // Reset or load existing order when modal opens
  useEffect(() => {
    if (!isOpen) return;
    setFormError('');
    setCopiedKey('');
    if (existingOrder) {
      setActiveOrder(existingOrder);
      setPaymentMethod(existingOrder.paymentMethod);
      setSelectedBank(existingOrder.selectedBank || 'BCA');
      setSenderName(existingOrder.senderName || existingOrder.customer.fullName);
      setReferenceNote(existingOrder.referenceNote || '');
      setProofName(existingOrder.paymentProofName || '');
      setProofPreview(existingOrder.paymentProofPreview || '');
      setShowOriginalQris(false);
      setStep(existingOrder.status === 'pending_payment' ? 'payment' : 'receipt');
    } else {
      setActiveOrder(null);
      setStep('shipping');
      setShowOriginalQris(false);
      setSenderName('');
      setReferenceNote('');
      setProofName('');
      setProofPreview('');
    }
  }, [isOpen, existingOrder]);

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

  const subtotal = useMemo(() => {
    if (activeOrder) return activeOrder.subtotal;
    return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [items, activeOrder]);

  const selectedShipping = useMemo(
    () => SHIPPING_METHODS.find((m) => m.id === shippingId) || SHIPPING_METHODS[0],
    [shippingId]
  );

  const discount = useMemo(() => {
    if (!appliedPromo || !PROMO_CODES[appliedPromo]) return 0;
    return Math.round(subtotal * PROMO_CODES[appliedPromo].discountRate);
  }, [appliedPromo, subtotal]);

  const effectiveShippingCost = useMemo(() => {
    if (selectedShipping.id === 'pickup_medan') return 0;
    if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
    return selectedShipping.cost;
  }, [selectedShipping, subtotal]);

  // Countdown timer for active pending order
  useEffect(() => {
    if (!isOpen || !activeOrder || step !== 'payment') return;
    const updateTimer = () => {
      const diff = Math.max(
        0,
        Math.floor((new Date(activeOrder.expiresAt).getTime() - Date.now()) / 1000)
      );
      setSecondsLeft(diff);
    };
    updateTimer();
    const timer = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, activeOrder, step]);

  // Generate Dynamic QRIS code (auto-filled nominal) from Sabina Collection official QRIS
  useEffect(() => {
    if (!activeOrder) return;
    const payload = buildDynamicQrisPayload({
      amount: activeOrder.totalAmount,
      invoiceId: activeOrder.id,
    });

    QRCode.toDataURL(payload, {
      width: 340,
      margin: 2,
      color: {
        dark: '#0E0E10',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => setQrisDataUrl(url))
      .catch(() => setQrisDataUrl(''));
  }, [activeOrder]);

  if (!isOpen) return null;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setAppliedPromo('');
      setPromoMessage('');
      return;
    }
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoMessage(`Kode ${code} aktif: ${PROMO_CODES[code].label}`);
    } else {
      setAppliedPromo('');
      setPromoMessage('Kode promo tidak ditemukan. Coba kode WASTRA10.');
    }
  };

  const handleProceedToPayment = () => {
    if (!customer.fullName.trim() || !customer.whatsapp.trim() || !customer.address.trim()) {
      setFormError('Nama lengkap, nomor WhatsApp, dan alamat pengiriman wajib diisi.');
      return;
    }
    const cleanPhone = customer.whatsapp.replace(/\D/g, '');
    if (cleanPhone.length < 9) {
      setFormError('Nomor WhatsApp minimal 9 digit (contoh: 081234567890).');
      return;
    }
    if (selectedShipping.id !== 'pickup_medan' && !customer.city.trim()) {
      setFormError('Kota / Kecamatan tujuan wajib diisi.');
      return;
    }
    setFormError('');

    const now = new Date();
    const expires = new Date(now.getTime() + PAYMENT_TIMEOUT_SECONDS * 1000);
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `JBT-${now.getFullYear()}-${randomSuffix}`;
    const uniqueCode = paymentMethod === 'bank_transfer' ? Math.floor(105 + Math.random() * 380) : 0;
    const totalAmount = Math.max(0, subtotal - discount + effectiveShippingCost + uniqueCode);

    const qrisPayload = buildDynamicQrisPayload({
      amount: totalAmount,
      invoiceId: orderId,
    });

    const newOrder: OrderRecord = {
      id: orderId,
      createdAt: now.toISOString(),
      expiresAt: expires.toISOString(),
      items: [...items],
      subtotal,
      discount,
      promoCode: appliedPromo || undefined,
      shippingMethod: selectedShipping,
      shippingCost: effectiveShippingCost,
      uniqueCode,
      totalAmount,
      paymentMethod,
      selectedBank: paymentMethod === 'bank_transfer' ? selectedBank : undefined,
      customer: { ...customer },
      status: 'pending_payment',
      qrisPayload,
    };

    setActiveOrder(newOrder);
    setSenderName(customer.fullName);
    onOrderCreated(newOrder);
    onClearCartAfterOrder();
    setStep('payment');
  };

  const handleSwitchPaymentMethod = (nextMethod: PaymentMethodType, nextBank?: BankCode) => {
    setPaymentMethod(nextMethod);
    if (nextBank) setSelectedBank(nextBank);
    if (!activeOrder) return;

    const bankToUse = nextBank || activeOrder.selectedBank || selectedBank;
    const nextUnique =
      nextMethod === 'bank_transfer'
        ? activeOrder.uniqueCode > 0
          ? activeOrder.uniqueCode
          : Math.floor(105 + Math.random() * 380)
        : 0;
    const nextTotal = Math.max(
      0,
      activeOrder.subtotal - activeOrder.discount + activeOrder.shippingCost + nextUnique
    );

    const updated: OrderRecord = {
      ...activeOrder,
      paymentMethod: nextMethod,
      selectedBank: nextMethod === 'bank_transfer' ? bankToUse : undefined,
      uniqueCode: nextUnique,
      totalAmount: nextTotal,
      qrisPayload: buildDynamicQrisPayload({
        amount: nextTotal,
        invoiceId: activeOrder.id,
      }),
    };
    setActiveOrder(updated);
    onOrderUpdated(updated);
  };

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 2000);
    } catch {
      setCopiedKey('');
    }
  };

  const handleProofUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProofName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProofPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRenewTimer = () => {
    if (!activeOrder) return;
    const nextExpires = new Date(Date.now() + PAYMENT_TIMEOUT_SECONDS * 1000).toISOString();
    const updated: OrderRecord = {
      ...activeOrder,
      expiresAt: nextExpires,
    };
    setActiveOrder(updated);
    onOrderUpdated(updated);
  };

  const handleDownloadQrisCard = () => {
    if (!activeOrder || !qrisDataUrl) return;
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0E0E10';
    ctx.fillRect(0, 0, canvas.width, 138);

    ctx.fillStyle = '#C9A24B';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('QRIS SABINA COLLECTION · JABUTAS', canvas.width / 2, 58);

    ctx.fillStyle = '#F4EFE6';
    ctx.font = '18px monospace';
    ctx.fillText(`NMID: ${OFFICIAL_QRIS_META.nmid} · A01`, canvas.width / 2, 100);

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 130, 175, 380, 380);

      ctx.fillStyle = '#57534E';
      ctx.font = '18px sans-serif';
      ctx.fillText('Nominal Otomatis Terisi Saat Scan:', canvas.width / 2, 590);

      ctx.fillStyle = '#0E0E10';
      ctx.font = 'bold 38px monospace';
      ctx.fillText(formatRupiah(activeOrder.totalAmount), canvas.width / 2, 642);

      ctx.fillStyle = '#57534E';
      ctx.font = '18px monospace';
      ctx.fillText(activeOrder.id, canvas.width / 2, 685);

      ctx.font = '16px sans-serif';
      ctx.fillText(
        'Mendukung BCA Mobile, Livin, BRImo, GoPay, OVO, DANA, ShopeePay',
        canvas.width / 2,
        748
      );
      ctx.fillText(
        'Batas waktu pembayaran: 5 menit sejak kode dibuat',
        canvas.width / 2,
        780
      );

      const link = document.createElement('a');
      link.download = `QRIS-${activeOrder.id}-${activeOrder.totalAmount}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = qrisDataUrl;
  };

  const handleConfirmPayment = () => {
    if (!activeOrder) return;
    if (activeOrder.paymentMethod === 'bank_transfer' && !senderName.trim()) {
      setFormError('Mohon isi nama pemilik rekening pengirim untuk verifikasi mutasi.');
      return;
    }
    setFormError('');

    const updated: OrderRecord = {
      ...activeOrder,
      status: 'verifying',
      senderName: senderName.trim() || activeOrder.customer.fullName,
      referenceNote: referenceNote.trim() || undefined,
      paymentProofName: proofName || undefined,
      paymentProofPreview: proofPreview || undefined,
    };
    setActiveOrder(updated);
    onOrderUpdated(updated);
    setStep('receipt');
  };

  const handleSimulateInstantPaid = () => {
    if (!activeOrder) return;
    const updated: OrderRecord = {
      ...activeOrder,
      status: 'paid',
    };
    setActiveOrder(updated);
    onOrderUpdated(updated);
  };

  const currentBankInfo =
    BANK_ACCOUNTS.find((b) => b.code === (activeOrder?.selectedBank || selectedBank)) ||
    BANK_ACCOUNTS[0];

  const minutesStr = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, '0');
  const secondsStr = (secondsLeft % 60).toString().padStart(2, '0');

  const buildWhatsappConfirmUrl = (order: OrderRecord) => {
    const itemsList = order.items
      .map((i) => `- ${i.product.name} x${i.quantity} (${formatRupiah(i.product.price * i.quantity)})`)
      .join('\n');
    const paymentLabel =
      order.paymentMethod === 'qris'
        ? 'QRIS Instant'
        : `Transfer Bank ${order.selectedBank || 'BCA'}`;
    const text = `Halo Jabutas, saya telah melakukan pembayaran untuk pesanan ${order.id}:\n\n${itemsList}\n\nTotal Bayar: ${formatRupiah(
      order.totalAmount
    )}\nMetode: ${paymentLabel}\nPengirim: ${order.senderName || order.customer.fullName}\nAlamat: ${
      order.customer.address
    }, ${order.customer.city}\n\nMohon konfirmasi proses pengirimannya. Terima kasih!`;
    return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Pembayaran Langsung Jabutas"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[94dvh] bg-surface border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-noir border-b border-border flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
            <div className="min-w-0">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-cream truncate">
                {step === 'shipping' && 'Pengiriman & Ringkasan Pesanan'}
                {step === 'payment' && `Pembayaran Langsung · ${activeOrder?.id}`}
                {step === 'receipt' && `Bukti Pesanan · ${activeOrder?.id}`}
              </h2>
              <p className="text-[11px] sm:text-xs text-muted truncate">
                Langkah {step === 'shipping' ? '1' : step === 'payment' ? '2' : '3'} dari 3 ·
                Pembayaran Aman QRIS &amp; Transfer Bank
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup checkout"
            className="w-10 h-10 rounded-lg border border-border text-cream hover:border-gold hover:text-gold flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {step === 'shipping' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Customer & Shipping */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-4">
                  <h3 className="font-serif text-lg font-bold text-cream">1. Data Penerima</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        value={customer.fullName}
                        onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                        placeholder="Contoh: Nadia Hutabarat"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        value={customer.whatsapp}
                        onChange={(e) => setCustomer({ ...customer, whatsapp: e.target.value })}
                        placeholder="0812-3456-7890"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">
                      Email (Opsional untuk Salinan Struk)
                    </label>
                    <input
                      type="email"
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      placeholder="nama@email.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">
                      Alamat Pengiriman Lengkap *
                    </label>
                    <textarea
                      rows={2}
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      placeholder="Nama jalan, nomor rumah, RT/RW, patokan"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        Kota / Kecamatan *
                      </label>
                      <input
                        type="text"
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                        placeholder="Kota Medan / Jakarta Selatan"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        Kode Pos
                      </label>
                      <input
                        type="text"
                        value={customer.postalCode}
                        onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                        placeholder="20155"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-noir border border-border text-sm text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping method */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <h3 className="font-serif text-lg font-bold text-cream">2. Kurir Pengiriman</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SHIPPING_METHODS.map((method) => {
                      const isSelected = shippingId === method.id;
                      const isFree =
                        method.id === 'pickup_medan' || subtotal >= FREE_SHIPPING_THRESHOLD;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setShippingId(method.id)}
                          className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-gold bg-gold/10'
                              : 'border-border bg-noir/60 hover:border-muted'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-cream">{method.name}</span>
                            <span className="font-mono text-xs font-semibold text-gold tabular-nums">
                              {isFree ? 'Gratis' : formatRupiah(method.cost)}
                            </span>
                          </div>
                          <p className="text-xs text-muted mt-1">{method.eta}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <h3 className="font-serif text-lg font-bold text-cream">
                    3. Metode Pembayaran Langsung
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('qris')}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                        paymentMethod === 'qris'
                          ? 'border-gold bg-gold/10'
                          : 'border-border bg-noir/60 hover:border-muted'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-cream font-semibold text-sm">
                        <QrCode className="w-4 h-4 text-gold" />
                        <span>QRIS Instant</span>
                      </div>
                      <p className="text-xs text-muted mt-1.5">
                        Scan via GoPay, OVO, DANA, ShopeePay, BCA, Mandiri, BRI, BNI
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('bank_transfer')}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                        paymentMethod === 'bank_transfer'
                          ? 'border-gold bg-gold/10'
                          : 'border-border bg-noir/60 hover:border-muted'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-cream font-semibold text-sm">
                        <Building2 className="w-4 h-4 text-gold" />
                        <span>Transfer Bank</span>
                      </div>
                      <p className="text-xs text-muted mt-1.5">
                        Transfer langsung ke rekening BCA, Mandiri, BRI, atau BNI Jabutas
                      </p>
                    </button>
                  </div>

                  {paymentMethod === 'bank_transfer' && (
                    <div className="grid grid-cols-4 gap-2 pt-1">
                      {BANK_ACCOUNTS.map((bank) => (
                        <button
                          key={bank.code}
                          type="button"
                          onClick={() => setSelectedBank(bank.code)}
                          className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                            selectedBank === bank.code
                              ? 'border-gold bg-gold text-noir'
                              : 'border-border bg-noir text-cream hover:border-muted'
                          }`}
                        >
                          {bank.code}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Summary & Promo */}
              <div className="lg:col-span-5">
                <div className="p-5 rounded-xl bg-noir border border-border space-y-4 sticky top-0">
                  <h3 className="font-serif text-lg font-bold text-cream">Ringkasan Pesanan</h3>

                  <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="text-cream font-medium truncate">{item.product.name}</p>
                          <p className="text-xs text-muted tabular-nums">
                            {item.quantity} x {formatRupiah(item.product.price)}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-cream tabular-nums shrink-0">
                          {formatRupiah(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Promo Code */}
                  <div className="pt-3 border-t border-border space-y-2">
                    <label className="block text-xs text-muted">
                      Kode Promo (coba <span className="font-mono text-gold">WASTRA10</span>)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Masukkan kode"
                        className="flex-1 px-3 py-2 rounded-lg bg-surface border border-border text-xs font-mono uppercase text-cream placeholder:text-muted/60 focus:outline-none focus:border-gold"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-3.5 py-2 rounded-lg border border-border text-xs font-semibold text-cream hover:border-gold hover:text-gold transition-colors cursor-pointer"
                      >
                        Pakai
                      </button>
                    </div>
                    {promoMessage && (
                      <p className="text-xs text-gold">{promoMessage}</p>
                    )}
                  </div>

                  {/* Breakdown */}
                  <div className="pt-3 border-t border-border space-y-2 text-sm">
                    <div className="flex justify-between text-muted">
                      <span>Subtotal</span>
                      <span className="font-mono text-cream tabular-nums">
                        {formatRupiah(subtotal)}
                      </span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Diskon ({appliedPromo})</span>
                        <span className="font-mono tabular-nums">-{formatRupiah(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-muted">
                      <span>Ongkos Kirim ({selectedShipping.name})</span>
                      <span className="font-mono text-cream tabular-nums">
                        {effectiveShippingCost === 0 ? 'Gratis' : formatRupiah(effectiveShippingCost)}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-border flex justify-between items-baseline">
                      <span className="font-semibold text-cream">Estimasi Total</span>
                      <span className="font-mono text-lg font-bold text-gold tabular-nums">
                        {formatRupiah(Math.max(0, subtotal - discount + effectiveShippingCost))}
                      </span>
                    </div>
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs text-red-400 bg-red-950/40 border border-red-900/60 rounded-lg p-3">
                      {formError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleProceedToPayment}
                    className="w-full py-3 px-4 rounded-lg bg-gold text-noir font-semibold text-sm hover:bg-gold/90 active:scale-[0.99] transition-all cursor-pointer"
                  >
                    {paymentMethod === 'qris'
                      ? 'Buat Kode QRIS Sekarang'
                      : `Lanjut Transfer Bank ${selectedBank}`}
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 'payment' && activeOrder && (
            <div className="space-y-6">
              {/* Countdown (5 minutes) & Method Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-noir border border-border">
                <div className="flex items-center gap-3">
                  <Clock className={`w-5 h-5 shrink-0 ${secondsLeft === 0 ? 'text-red-400' : 'text-gold'}`} />
                  <div>
                    <p className="text-xs text-muted">
                      {secondsLeft === 0
                        ? 'Batas waktu pembayaran 5 menit telah berakhir'
                        : 'Selesaikan pembayaran dalam waktu 5 menit'}
                    </p>
                    <div className="flex items-center gap-3">
                      <p
                        className={`font-mono text-base font-bold tabular-nums ${
                          secondsLeft === 0 ? 'text-red-400' : 'text-cream'
                        }`}
                      >
                        {minutesStr}:{secondsStr} menit
                      </p>
                      {secondsLeft === 0 && (
                        <button
                          type="button"
                          onClick={handleRenewTimer}
                          className="text-xs font-semibold text-gold underline underline-offset-4 hover:text-cream cursor-pointer"
                        >
                          Perbarui Timer 5 Menit
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-1 rounded-lg bg-surface border border-border">
                  <button
                    type="button"
                    onClick={() => handleSwitchPaymentMethod('qris')}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      activeOrder.paymentMethod === 'qris'
                        ? 'bg-gold text-noir'
                        : 'text-cream/80 hover:text-cream'
                    }`}
                  >
                    QRIS Instant
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchPaymentMethod('bank_transfer', selectedBank)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      activeOrder.paymentMethod === 'bank_transfer'
                        ? 'bg-gold text-noir'
                        : 'text-cream/80 hover:text-cream'
                    }`}
                  >
                    Transfer Bank
                  </button>
                </div>
              </div>

              {activeOrder.paymentMethod === 'qris' ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Dynamic Sabina Collection QRIS Card (Auto Amount) */}
                  <div className="md:col-span-5 flex flex-col items-center p-5 rounded-2xl bg-white text-[#0E0E10] shadow-lg space-y-4">
                    <div className="w-full flex items-center justify-between border-b border-neutral-200 pb-3">
                      <span className="font-bold tracking-tight text-lg">QRIS</span>
                      <span className="text-xs font-mono text-neutral-600">
                        NMID: {OFFICIAL_QRIS_META.nmid}
                      </span>
                    </div>

                    <div className="text-center">
                      <p className="font-serif font-bold text-lg">{OFFICIAL_QRIS_META.merchantName}</p>
                      <p className="text-xs text-neutral-600">Medan (Kota) · Nominal Otomatis</p>
                    </div>

                    {showOriginalQris ? (
                      <div className="w-full overflow-hidden rounded-xl border border-neutral-200 bg-white">
                        <img
                          src={OFFICIAL_QRIS_IMAGE}
                          alt={`Kartu QRIS Statis ${OFFICIAL_QRIS_META.merchantName}`}
                          className="w-full h-auto object-contain block"
                        />
                      </div>
                    ) : qrisDataUrl ? (
                      <img
                        src={qrisDataUrl}
                        alt={`QRIS Dinamis ${OFFICIAL_QRIS_META.merchantName} ${formatRupiah(
                          activeOrder.totalAmount
                        )}`}
                        className="w-52 h-52 sm:w-60 sm:h-60 rounded-lg border border-neutral-200"
                      />
                    ) : (
                      <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-lg bg-neutral-100 flex items-center justify-center text-xs text-neutral-500">
                        Menyiapkan QRIS...
                      </div>
                    )}

                    <div className="w-full p-3.5 rounded-xl bg-neutral-100 border border-neutral-200 text-center space-y-1">
                      <p className="text-[11px] text-neutral-600">
                        {showOriginalQris
                          ? 'Mode Kartu Statis (Masukkan Nominal Manual)'
                          : 'Nominal Otomatis Terisi Saat Scan'}
                      </p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-[#0E0E10]">
                        {formatRupiah(activeOrder.totalAmount)}
                      </p>
                      <p className="text-[11px] font-mono text-neutral-500">{activeOrder.id}</p>
                    </div>

                    <div className="w-full space-y-2">
                      <button
                        type="button"
                        onClick={handleDownloadQrisCard}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0E0E10] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Unduh QRIS Nominal Otomatis (PNG)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowOriginalQris((v) => !v)}
                        className="w-full py-2 px-3 rounded-lg border border-neutral-300 text-[11px] font-medium text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                      >
                        {showOriginalQris
                          ? 'Kembali ke QRIS Nominal Otomatis'
                          : 'Lihat Kartu QRIS Statis Asli'}
                      </button>
                    </div>
                  </div>

                  {/* QRIS Instructions & Confirm */}
                  <div className="md:col-span-7 space-y-5">
                    <div className="p-5 rounded-xl bg-noir border border-border space-y-3">
                      <h3 className="font-serif text-lg font-bold text-cream">
                        Cara Bayar QRIS {OFFICIAL_QRIS_META.merchantName} (Nominal Otomatis)
                      </h3>
                      <ol className="space-y-2 text-sm text-cream/85 list-decimal list-inside">
                        <li>
                          Buka aplikasi e-wallet atau mobile banking Anda (BCA Mobile, Livin&apos;
                          Mandiri, BRImo, BNI Mobile, GoPay, OVO, DANA, atau ShopeePay).
                        </li>
                        <li>
                          Pilih menu <strong>Scan / Bayar QRIS</strong> dan pindai kode QR di
                          samping, atau unduh PNG untuk diunggah dari galeri.
                        </li>
                        <li>
                          Nama merchant <strong>{OFFICIAL_QRIS_META.merchantName}</strong> dan
                          nominal{' '}
                          <span className="font-mono text-gold tabular-nums">
                            {formatRupiah(activeOrder.totalAmount)}
                          </span>{' '}
                          akan <strong>muncul otomatis</strong> tanpa perlu mengetik manual.
                        </li>
                        <li>
                          Selesaikan pembayaran dalam <strong>5 menit</strong>, lalu konfirmasi di
                          bawah ini.
                        </li>
                      </ol>
                    </div>

                    <div className="p-5 rounded-xl bg-noir border border-border space-y-4">
                      <h4 className="text-sm font-semibold text-cream">
                        Konfirmasi Pembayaran QRIS
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-muted mb-1">
                            Nama Pengirim / E-Wallet
                          </label>
                          <input
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder="Contoh: Nadia (GoPay)"
                            className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-cream focus:outline-none focus:border-gold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-muted mb-1">
                            No. Referensi (Opsional)
                          </label>
                          <input
                            type="text"
                            value={referenceNote}
                            onChange={(e) => setReferenceNote(e.target.value)}
                            placeholder="Contoh: RRN 839201"
                            className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm font-mono text-cream focus:outline-none focus:border-gold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-muted mb-1.5">
                          Unggah Screenshot Bukti Bayar (Opsional)
                        </label>
                        <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-dashed border-border hover:border-gold/60 bg-surface/60 text-xs text-cream/85 cursor-pointer transition-colors">
                          <Upload className="w-4 h-4 text-gold" />
                          <span>{proofName ? proofName : 'Pilih gambar bukti transfer / QRIS'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleProofUpload}
                            className="sr-only"
                          />
                        </label>
                        {proofPreview && (
                          <img
                            src={proofPreview}
                            alt="Pratinjau bukti pembayaran QRIS"
                            className="mt-3 max-h-36 rounded-lg border border-border object-contain mx-auto"
                          />
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={handleConfirmPayment}
                        className="w-full py-3 px-5 rounded-lg bg-gold text-noir font-semibold text-sm hover:bg-gold/90 active:scale-[0.99] transition-all cursor-pointer"
                      >
                        Saya Sudah Bayar via QRIS
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Bank Selector & Account Details */}
                  <div className="md:col-span-6 space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {BANK_ACCOUNTS.map((bank) => {
                        const active = currentBankInfo.code === bank.code;
                        return (
                          <button
                            key={bank.code}
                            type="button"
                            onClick={() => handleSwitchPaymentMethod('bank_transfer', bank.code)}
                            className={`py-2.5 px-3 min-h-[44px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'border-gold bg-gold text-noir'
                                : 'border-border bg-noir text-cream hover:border-muted'
                            }`}
                          >
                            {bank.code}
                          </button>
                        );
                      })}
                    </div>

                    <div className="p-6 rounded-2xl bg-noir border border-border space-y-5">
                      <div>
                        <p className="text-xs text-muted">{currentBankInfo.branch}</p>
                        <h3 className="font-serif text-xl font-bold text-cream mt-0.5">
                          {currentBankInfo.name}
                        </h3>
                      </div>

                      <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-muted">Nomor Rekening Tujuan</p>
                          <p className="font-mono text-xl font-bold text-cream tabular-nums mt-0.5">
                            {currentBankInfo.accountNumber}
                          </p>
                          <p className="text-xs text-gold mt-1">
                            a.n. {currentBankInfo.accountHolder}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              'rek',
                              currentBankInfo.accountNumber.replace(/\s/g, '')
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs font-medium text-cream hover:border-gold hover:text-gold transition-colors shrink-0 cursor-pointer"
                        >
                          {copiedKey === 'rek' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-gold" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-muted">
                            Total Transfer Persis (termasuk kode unik{' '}
                            <span className="font-mono text-gold">+{activeOrder.uniqueCode}</span>)
                          </p>
                          <p className="font-mono text-xl font-bold text-gold tabular-nums mt-0.5">
                            {formatRupiah(activeOrder.totalAmount)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText('total', activeOrder.totalAmount.toString())
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs font-medium text-cream hover:border-gold hover:text-gold transition-colors shrink-0 cursor-pointer"
                        >
                          {copiedKey === 'total' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-gold" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-xs text-muted leading-relaxed">
                        Transfer tepat hingga 3 digit terakhir agar tim Sabina Collection dapat
                        memverifikasi mutasi rekening secara cepat.
                      </p>
                    </div>
                  </div>

                  {/* Proof & Confirmation */}
                  <div className="md:col-span-6 p-6 rounded-2xl bg-noir border border-border space-y-4">
                    <h3 className="font-serif text-lg font-bold text-cream">
                      Konfirmasi Transfer Bank
                    </h3>

                    <div>
                      <label className="block text-xs text-muted mb-1.5">
                        Nama Pemilik Rekening Pengirim *
                      </label>
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Sesuai nama di buku tabungan"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-border text-sm text-cream focus:outline-none focus:border-gold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-muted mb-1.5">
                        Bank Asal / Catatan (Opsional)
                      </label>
                      <input
                        type="text"
                        value={referenceNote}
                        onChange={(e) => setReferenceNote(e.target.value)}
                        placeholder="Contoh: Transfer dari BCA Mobile"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-border text-sm text-cream focus:outline-none focus:border-gold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-muted mb-1.5">
                        Unggah Bukti Transfer (Opsional)
                      </label>
                      <label className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg border border-dashed border-border hover:border-gold/60 bg-surface/60 text-xs text-cream/85 cursor-pointer transition-colors">
                        <Upload className="w-4 h-4 text-gold" />
                        <span>{proofName ? proofName : 'Pilih foto struk / screenshot m-banking'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProofUpload}
                          className="sr-only"
                        />
                      </label>
                      {proofPreview && (
                        <img
                          src={proofPreview}
                          alt="Pratinjau bukti transfer"
                          className="mt-3 max-h-36 rounded-lg border border-border object-contain mx-auto"
                        />
                      )}
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs text-red-400">
                        {formError}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={handleConfirmPayment}
                      className="w-full py-3 px-5 rounded-lg bg-gold text-noir font-semibold text-sm hover:bg-gold/90 active:scale-[0.99] transition-all cursor-pointer"
                    >
                      Konfirmasi Transfer Saya
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 'receipt' && activeOrder && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="p-6 rounded-2xl bg-noir border border-border text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gold/15 border border-gold/40 text-gold flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-xs font-mono uppercase tracking-wider text-gold">
                  {activeOrder.status === 'paid'
                    ? 'Pembayaran Terverifikasi · Sedang Dikemas'
                    : 'Menunggu Verifikasi Pembayaran'}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
                  Terima Kasih, {activeOrder.customer.fullName}
                </h3>
                <p className="text-sm text-muted max-w-md mx-auto">
                  Pesanan <span className="font-mono text-cream">{activeOrder.id}</span> telah
                  dicatat. Anda dapat mengirim salinan bukti ke WhatsApp Jabutas atau pantau di
                  menu Pesanan.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-noir border border-border space-y-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                  <span className="text-muted">Metode Pembayaran</span>
                  <span className="font-semibold text-cream">
                    {activeOrder.paymentMethod === 'qris'
                      ? 'QRIS Instant'
                      : `Transfer Bank ${activeOrder.selectedBank || 'BCA'}`}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                  <span className="text-muted">Kurir Pengiriman</span>
                  <span className="text-cream">{activeOrder.shippingMethod.name}</span>
                </div>
                <div className="space-y-2 pb-3 border-b border-border">
                  {activeOrder.items.map((item) => (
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
                <div className="flex items-center justify-between pt-1">
                  <span className="font-semibold text-cream">Total Dibayarkan</span>
                  <span className="font-mono text-lg font-bold text-gold tabular-nums">
                    {formatRupiah(activeOrder.totalAmount)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsappConfirmUrl(activeOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gold text-noir font-semibold text-sm hover:bg-gold/90 transition-colors"
                >
                  <span>Kirim Bukti via WhatsApp</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                {activeOrder.status !== 'paid' && (
                  <button
                    type="button"
                    onClick={handleSimulateInstantPaid}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-border bg-noir text-cream text-sm font-semibold hover:border-gold hover:text-gold transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold" />
                    <span>Tandai Terverifikasi</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToOrders();
                  }}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-border text-cream/85 text-sm font-medium hover:text-cream hover:border-muted transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Lihat Riwayat Pesanan</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

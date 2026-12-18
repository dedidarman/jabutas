export type ProductCategory = 'handbag' | 'slingbag' | 'aksesoris';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  badge: string;
  material: string;
  desc: string;
  motifAccent?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ShippingMethodId = 'jne_reg' | 'jnt_exp' | 'sicepat' | 'pickup_medan';

export interface ShippingMethod {
  id: ShippingMethodId;
  name: string;
  eta: string;
  cost: number;
  description: string;
}

export type PaymentMethodType = 'qris' | 'bank_transfer';

export type BankCode = 'BCA' | 'MANDIRI' | 'BRI' | 'BNI';

export interface BankAccount {
  code: BankCode;
  name: string;
  accountNumber: string;
  accountHolder: string;
  branch: string;
  accentColor: string;
}

export type OrderStatus = 'pending_payment' | 'verifying' | 'paid' | 'processing';

export interface CustomerDetails {
  fullName: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  notes: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  expiresAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingMethod: ShippingMethod;
  shippingCost: number;
  uniqueCode: number;
  totalAmount: number;
  paymentMethod: PaymentMethodType;
  selectedBank?: BankCode;
  customer: CustomerDetails;
  status: OrderStatus;
  paymentProofName?: string;
  paymentProofPreview?: string;
  senderName?: string;
  referenceNote?: string;
  qrisPayload?: string;
}

export interface Testimonial {
  id: string;
  nama: string;
  kota?: string;
  rating: number;
  pesan: string;
  tanggal: string;
  produk?: string;
}

export type PageRoute = 'home' | 'produk' | 'about' | 'kontak' | 'pesanan';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  sku: string;
  description: string;
  stock: number;
  imageColor: string;
  taxRate: number;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  customerId?: string;
  discountCode?: string;
  globalDiscount: number;
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  total: number;
}

export type PaymentMethod = 'cash' | 'card' | 'crypto' | 'credits';

export interface Payment {
  id: string;
  orderId: string;
  method: PaymentMethod;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  timestamp: string;
  reference?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface Order {
  id: string;
  customerId?: string;
  items: OrderItem[];
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  total: number;
  payment?: Payment;
  status: 'pending' | 'completed' | 'cancelled' | 'refunded';
  createdAt: string;
  receiptId?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  credits: number;
  totalSpent: number;
  orderCount: number;
  joinedAt: string;
}

export interface InventoryEntry {
  productId: string;
  productName: string;
  sku: string;
  stock: number;
  lowStockThreshold: number;
  lastUpdated: string;
}

export interface Receipt {
  id: string;
  orderId: string;
  customerId?: string;
  items: OrderItem[];
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  total: number;
  paymentMethod: PaymentMethod;
  issuedAt: string;
  cashierName: string;
}

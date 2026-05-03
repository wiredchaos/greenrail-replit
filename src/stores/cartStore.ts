import { create } from 'zustand';
import { Cart, CartItem, Product, Customer } from '../models';

interface CartStore {
  cart: Cart;
  selectedCustomer: Customer | null;
  addItem: (product: Product) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  applyItemDiscount: (itemId: string, discount: number) => void;
  applyGlobalDiscount: (discount: number) => void;
  clearCart: () => void;
  setCustomer: (customer: Customer | null) => void;
}

const emptyCart = (): Cart => ({
  id: `cart-${Date.now()}`,
  items: [],
  globalDiscount: 0,
  subtotal: 0,
  taxTotal: 0,
  discountTotal: 0,
  total: 0,
});

function calculateTotals(cart: Cart): Cart {
  const subtotal = cart.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemDiscounts = cart.items.reduce((sum, item) => sum + item.unitPrice * item.quantity * item.discount, 0);
  const afterItemDiscounts = subtotal - itemDiscounts;
  const globalDiscountAmount = afterItemDiscounts * cart.globalDiscount;
  const discountTotal = itemDiscounts + globalDiscountAmount;
  const taxTotal = cart.items.reduce((sum, item) => {
    const itemNet = item.unitPrice * item.quantity * (1 - item.discount) * (1 - cart.globalDiscount);
    return sum + itemNet * item.product.taxRate;
  }, 0);
  const total = subtotal - discountTotal + taxTotal;
  return {
    ...cart, subtotal, taxTotal, discountTotal, total,
    items: cart.items.map(item => ({
      ...item,
      total: item.unitPrice * item.quantity * (1 - item.discount),
    })),
  };
}

export const useCartStore = create<CartStore>((set) => ({
  cart: emptyCart(),
  selectedCustomer: null,

  addItem: (product) => set((state) => {
    const existing = state.cart.items.find(i => i.productId === product.id);
    let items: CartItem[];
    if (existing) {
      items = state.cart.items.map(i =>
        i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    } else {
      const newItem: CartItem = {
        id: `ci-${Date.now()}`,
        productId: product.id,
        product,
        quantity: 1,
        unitPrice: product.price,
        discount: 0,
        total: product.price,
      };
      items = [...state.cart.items, newItem];
    }
    const updated = calculateTotals({ ...state.cart, items });
    return { cart: updated };
  }),

  removeItem: (itemId) => set((state) => {
    const items = state.cart.items.filter(i => i.id !== itemId);
    return { cart: calculateTotals({ ...state.cart, items }) };
  }),

  updateQuantity: (itemId, quantity) => set((state) => {
    if (quantity <= 0) {
      const items = state.cart.items.filter(i => i.id !== itemId);
      return { cart: calculateTotals({ ...state.cart, items }) };
    }
    const items = state.cart.items.map(i => i.id === itemId ? { ...i, quantity } : i);
    return { cart: calculateTotals({ ...state.cart, items }) };
  }),

  applyItemDiscount: (itemId, discount) => set((state) => {
    const items = state.cart.items.map(i => i.id === itemId ? { ...i, discount: Math.min(1, Math.max(0, discount)) } : i);
    return { cart: calculateTotals({ ...state.cart, items }) };
  }),

  applyGlobalDiscount: (discount) => set((state) => {
    const updated = { ...state.cart, globalDiscount: Math.min(1, Math.max(0, discount)) };
    return { cart: calculateTotals(updated) };
  }),

  clearCart: () => set({ cart: emptyCart() }),

  setCustomer: (customer) => set({ selectedCustomer: customer }),
}));

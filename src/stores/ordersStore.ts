import { create } from 'zustand';
import { Order, Receipt } from '../models';
import { orders as mockOrders, receipts as mockReceipts } from '../data/mockData';

interface OrdersStore {
  orders: Order[];
  receipts: Receipt[];
  addOrder: (order: Order) => void;
  getOrderById: (id: string) => Order | undefined;
  addReceipt: (receipt: Receipt) => void;
}

export const useOrdersStore = create<OrdersStore>((set, get) => ({
  orders: mockOrders,
  receipts: mockReceipts,
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  getOrderById: (id) => get().orders.find(o => o.id === id),
  addReceipt: (receipt) => set((state) => ({ receipts: [receipt, ...state.receipts] })),
}));

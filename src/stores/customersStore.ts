import { create } from 'zustand';
import { Customer } from '../models';
import { customers as mockCustomers } from '../data/mockData';

interface CustomersStore {
  customers: Customer[];
  getCustomerById: (id: string) => Customer | undefined;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  addCustomer: (customer: Customer) => void;
}

export const useCustomersStore = create<CustomersStore>((set, get) => ({
  customers: mockCustomers,
  getCustomerById: (id) => get().customers.find(c => c.id === id),
  updateCustomer: (id, updates) => set((state) => ({
    customers: state.customers.map(c => c.id === id ? { ...c, ...updates } : c),
  })),
  addCustomer: (customer) => set((state) => ({ customers: [...state.customers, customer] })),
}));

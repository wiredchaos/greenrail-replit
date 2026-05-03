import { useState } from 'react';
import { Customer } from '../models';
import { useCustomersStore } from '../stores/customersStore';
import { formatCurrency, formatDate } from '../utils/format';

export function CustomersPage() {
  const customers = useCustomersStore(s => s.customers);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-y-auto p-4">
        <h1 className="text-lg font-bold text-cyan-400 neon-text mb-4 uppercase tracking-wider">Customers</h1>
        <div className="space-y-2">
          {customers.map(customer => (
            <button
              key={customer.id}
              onClick={() => setSelectedCustomer(customer)}
              className={`w-full text-left p-3 rounded border transition-all ${
                selectedCustomer?.id === customer.id
                  ? 'bg-cyan-500/10 border-cyan-500/50'
                  : 'bg-white/5 border-white/5 hover:border-cyan-500/30'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-white font-medium text-sm">{customer.name}</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">{customer.email}</div>
              <div className="flex gap-4 text-xs mt-1">
                <span className="text-gray-500">Orders: <span className="text-white">{customer.orderCount}</span></span>
                <span className="text-gray-500">Spent: <span className="text-cyan-400">{formatCurrency(customer.totalSpent)}</span></span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedCustomer && (
        <div className="w-80 shrink-0 border-l border-cyan-500/20 p-4 overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-bold text-cyan-400">{selectedCustomer.name}</h2>
            <button onClick={() => setSelectedCustomer(null)} className="text-gray-500 hover:text-white text-sm">×</button>
          </div>
          <div className="space-y-2 text-xs text-gray-400">
            <div>Email: <span className="text-white">{selectedCustomer.email}</span></div>
            {selectedCustomer.phone && <div>Phone: <span className="text-white">{selectedCustomer.phone}</span></div>}
            <div>Credits: <span className="text-yellow-400">{selectedCustomer.credits}</span></div>
            <div>Total Orders: <span className="text-white">{selectedCustomer.orderCount}</span></div>
            <div>Total Spent: <span className="text-cyan-400">{formatCurrency(selectedCustomer.totalSpent)}</span></div>
            <div>Joined: <span className="text-white">{formatDate(selectedCustomer.joinedAt)}</span></div>
          </div>
        </div>
      )}
    </div>
  );
}

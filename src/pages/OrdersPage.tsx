import { useState } from 'react';
import { Order, OrderItem } from '../models';
import { useOrdersStore } from '../stores/ordersStore';
import { formatCurrency, formatDate } from '../utils/format';

const statusColors: Record<string, string> = {
  pending: 'text-yellow-400',
  processing: 'text-cyan-400',
  completed: 'text-green-400',
  cancelled: 'text-red-400',
  refunded: 'text-purple-400',
};

export function OrdersPage() {
  const orders = useOrdersStore(s => s.orders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-y-auto p-4">
        <h1 className="text-lg font-bold text-cyan-400 neon-text mb-4 uppercase tracking-wider">Orders</h1>
        <div className="space-y-2">
          {orders.map(order => (
            <button
              key={order.id}
              onClick={() => setSelectedOrder(order)}
              className={`w-full text-left p-3 rounded border transition-all ${
                selectedOrder?.id === order.id
                  ? 'bg-cyan-500/10 border-cyan-500/50'
                  : 'bg-white/5 border-white/5 hover:border-cyan-500/30'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-white font-medium text-sm">#{order.id.slice(-6).toUpperCase()}</span>
                <span className={`text-xs ${statusColors[order.status] ?? 'text-gray-400'}`}>{order.status}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{formatDate(order.createdAt)}</span>
                <span className="text-cyan-400">{formatCurrency(order.total)}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedOrder && (
        <div className="w-80 shrink-0 border-l border-cyan-500/20 p-4 overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-bold text-cyan-400">#{selectedOrder.id.slice(-6).toUpperCase()}</h2>
            <button onClick={() => setSelectedOrder(null)} className="text-gray-500 hover:text-white text-sm">×</button>
          </div>
          <div className="space-y-1 text-xs text-gray-400 mb-4">
            <div>Status: <span className={statusColors[selectedOrder.status]}>{selectedOrder.status}</span></div>
            <div>Date: {formatDate(selectedOrder.createdAt)}</div>
            {selectedOrder.customerId && <div>Customer ID: {selectedOrder.customerId}</div>}
          </div>
          <div className="space-y-1 mb-4">
            {selectedOrder.items.map((item: OrderItem) => (
              <div key={item.id} className="flex justify-between text-xs">
                <span className="text-gray-300">{item.productName} ×{item.quantity}</span>
                <span className="text-white">{formatCurrency(item.total)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-2 space-y-1 text-xs">
            <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>{formatCurrency(selectedOrder.subtotal)}</span></div>
            <div className="flex justify-between text-gray-400"><span>Tax</span><span>{formatCurrency(selectedOrder.taxTotal)}</span></div>
            <div className="flex justify-between font-bold text-white text-sm"><span>Total</span><span className="text-cyan-400">{formatCurrency(selectedOrder.total)}</span></div>
          </div>
        </div>
      )}
    </div>
  );
}

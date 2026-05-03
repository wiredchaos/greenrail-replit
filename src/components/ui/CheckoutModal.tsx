import { useState } from 'react';
import { PaymentMethod, Order, Receipt } from '../../models';
import { useCartStore } from '../../stores/cartStore';
import { useOrdersStore } from '../../stores/ordersStore';
import { useInventoryStore } from '../../stores/inventoryStore';
import { ReceiptView } from './ReceiptView';
import { formatCurrency, generateId } from '../../utils/format';

interface CheckoutModalProps {
  onClose: () => void;
}

const paymentMethods: { method: PaymentMethod; label: string; icon: string }[] = [
  { method: 'cash', label: 'Cash', icon: '💵' },
  { method: 'card', label: 'Card', icon: '💳' },
  { method: 'crypto', label: 'Crypto', icon: '₿' },
  { method: 'credits', label: 'Credits', icon: '⭐' },
];

export function CheckoutModal({ onClose }: CheckoutModalProps) {
  const { cart, selectedCustomer, clearCart } = useCartStore();
  const { addOrder, addReceipt } = useOrdersStore();
  const { updateStock } = useInventoryStore();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('cash');
  const [amountTendered, setAmountTendered] = useState('');
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const change = selectedMethod === 'cash' && amountTendered
    ? parseFloat(amountTendered) - cart.total
    : 0;

  const handleConfirm = () => {
    const orderId = generateId('ord');
    const paymentId = generateId('pay');
    const receiptId = generateId('rec');
    const now = new Date().toISOString();

    const orderItems = cart.items.map(item => ({
      id: generateId('oi'),
      productId: item.productId,
      productName: item.product.name,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      discount: item.discount,
      total: item.total,
    }));

    const order: Order = {
      id: orderId,
      customerId: selectedCustomer?.id,
      items: orderItems,
      subtotal: cart.subtotal,
      taxTotal: cart.taxTotal,
      discountTotal: cart.discountTotal,
      total: cart.total,
      payment: {
        id: paymentId,
        orderId,
        method: selectedMethod,
        amount: cart.total,
        status: 'completed',
        timestamp: now,
      },
      status: 'completed',
      createdAt: now,
      receiptId,
    };

    const newReceipt: Receipt = {
      id: receiptId,
      orderId,
      customerId: selectedCustomer?.id,
      items: orderItems,
      subtotal: cart.subtotal,
      taxTotal: cart.taxTotal,
      discountTotal: cart.discountTotal,
      total: cart.total,
      paymentMethod: selectedMethod,
      issuedAt: now,
      cashierName: 'Cashier',
    };

    cart.items.forEach(item => updateStock(item.productId, -item.quantity));
    addOrder(order);
    addReceipt(newReceipt);
    setReceipt(newReceipt);
  };

  const handleNewSale = () => {
    clearCart();
    onClose();
  };

  if (receipt) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
        <div className="glass-panel rounded-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
          <ReceiptView receipt={receipt} onNewSale={handleNewSale} />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="glass-panel rounded-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-cyan-400">Checkout</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">×</button>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">Order Summary</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {cart.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-300">{item.quantity}× {item.product.name}</span>
                  <span className="text-white">{formatCurrency(item.total)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 mt-3 pt-3 space-y-1">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Subtotal</span><span>{formatCurrency(cart.subtotal)}</span>
              </div>
              {cart.discountTotal > 0 && (
                <div className="flex justify-between text-sm text-yellow-400">
                  <span>Discount</span><span>-{formatCurrency(cart.discountTotal)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-gray-400">
                <span>Tax</span><span>{formatCurrency(cart.taxTotal)}</span>
              </div>
              <div className="flex justify-between font-bold text-white text-lg">
                <span>Total</span><span className="text-cyan-400">{formatCurrency(cart.total)}</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">Payment Method</h3>
            <div className="grid grid-cols-2 gap-2">
              {paymentMethods.map(({ method, label, icon }) => (
                <button
                  key={method}
                  onClick={() => setSelectedMethod(method)}
                  className={`p-3 rounded border text-sm font-medium transition-all ${
                    selectedMethod === method
                      ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400'
                      : 'border-white/10 text-gray-400 hover:border-white/30'
                  }`}
                >
                  <span className="mr-2">{icon}</span>{label}
                </button>
              ))}
            </div>
          </div>

          {selectedMethod === 'cash' && (
            <div className="mb-6">
              <label className="text-sm text-gray-400 block mb-2">Amount Tendered</label>
              <input
                type="number"
                value={amountTendered}
                onChange={e => setAmountTendered(e.target.value)}
                placeholder={cart.total.toFixed(2)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded text-white focus:outline-none focus:border-cyan-500/60"
              />
              {change > 0 && (
                <div className="mt-2 text-green-400 text-sm">Change: {formatCurrency(change)}</div>
              )}
              {change < 0 && amountTendered && (
                <div className="mt-2 text-red-400 text-sm">Insufficient amount</div>
              )}
            </div>
          )}

          {selectedMethod === 'card' && (
            <div className="mb-6 p-4 border border-cyan-500/20 rounded text-center text-gray-400">
              <div className="text-4xl mb-2">💳</div>
              <div>Card terminal ready</div>
              <div className="text-xs text-gray-600 mt-1">Tap, insert, or swipe card</div>
            </div>
          )}

          {selectedMethod === 'crypto' && (
            <div className="mb-6 p-4 border border-purple-500/20 rounded text-center text-gray-400">
              <div className="text-4xl mb-2">₿</div>
              <div className="text-xs text-gray-500 font-mono">Scan QR to pay</div>
              <div className="w-24 h-24 border border-purple-500/30 mx-auto mt-2 flex items-center justify-center text-purple-400 text-xs">
                QR Placeholder
              </div>
            </div>
          )}

          {selectedMethod === 'credits' && (
            <div className="mb-6 p-4 border border-yellow-500/20 rounded text-gray-400">
              <div className="flex justify-between text-sm">
                <span>Customer Credits</span>
                <span className="text-yellow-400">{formatCurrency(selectedCustomer?.credits ?? 0)}</span>
              </div>
              {selectedCustomer && selectedCustomer.credits < cart.total && (
                <div className="text-red-400 text-xs mt-2">Insufficient credits</div>
              )}
            </div>
          )}

          <button
            onClick={handleConfirm}
            disabled={
              (selectedMethod === 'cash' && parseFloat(amountTendered || '0') < cart.total) ||
              (selectedMethod === 'credits' && (selectedCustomer?.credits ?? 0) < cart.total)
            }
            className="w-full py-3 rounded font-bold uppercase tracking-wider transition-all bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/30 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Confirm Payment — {formatCurrency(cart.total)}
          </button>
        </div>
      </div>
    </div>
  );
}

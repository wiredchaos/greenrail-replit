import { useState } from 'react';
import { useCartStore } from '../../stores/cartStore';
import { CheckoutModal } from './CheckoutModal';
import { formatCurrency } from '../../utils/format';

export function CartPanel() {
  const { cart, removeItem, updateQuantity, applyItemDiscount, applyGlobalDiscount, clearCart } = useCartStore();
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <div className="flex flex-col h-full bg-black/40 border-l border-cyan-500/20">
      <div className="p-3 border-b border-cyan-500/20">
        <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">Cart</h2>
        <div className="text-xs text-gray-500">{cart.items.reduce((s, i) => s + i.quantity, 0)} items</div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {cart.items.length === 0 && (
          <div className="text-center text-gray-600 text-sm mt-8">Cart is empty</div>
        )}
        {cart.items.map(item => (
          <div key={item.id} className="bg-white/5 rounded p-2 border border-white/5">
            <div className="flex justify-between items-start mb-1">
              <span className="text-xs text-white font-medium truncate flex-1 mr-1">{item.product.name}</span>
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-400/60 hover:text-red-400 text-xs leading-none"
              >×</button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-5 h-5 rounded border border-white/20 text-white text-xs flex items-center justify-center hover:border-cyan-400"
              >-</button>
              <span className="text-white text-xs w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-5 h-5 rounded border border-white/20 text-white text-xs flex items-center justify-center hover:border-cyan-400"
              >+</button>
              <span className="text-gray-400 text-xs ml-auto">{formatCurrency(item.total)}</span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-gray-600">Disc%</span>
              <input
                type="number"
                min="0"
                max="100"
                value={(item.discount * 100).toFixed(0)}
                onChange={e => applyItemDiscount(item.id, parseFloat(e.target.value) / 100)}
                className="w-12 text-xs bg-white/5 border border-white/10 rounded px-1 py-0.5 text-white"
              />
            </div>
          </div>
        ))}
      </div>

      {cart.items.length > 0 && (
        <div className="p-3 border-t border-cyan-500/20 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Global Disc%</span>
            <input
              type="number"
              min="0"
              max="100"
              value={(cart.globalDiscount * 100).toFixed(0)}
              onChange={e => applyGlobalDiscount(parseFloat(e.target.value) / 100)}
              className="w-14 text-xs bg-white/5 border border-white/10 rounded px-1 py-0.5 text-white"
            />
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span><span>{formatCurrency(cart.subtotal)}</span>
            </div>
            {cart.discountTotal > 0 && (
              <div className="flex justify-between text-yellow-400">
                <span>Discount</span><span>-{formatCurrency(cart.discountTotal)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-400">
              <span>Tax</span><span>{formatCurrency(cart.taxTotal)}</span>
            </div>
            <div className="flex justify-between font-bold text-white text-sm">
              <span>Total</span><span className="text-cyan-400">{formatCurrency(cart.total)}</span>
            </div>
          </div>

          <button
            onClick={() => setShowCheckout(true)}
            className="w-full py-2 rounded font-bold uppercase tracking-wider text-sm bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/30 transition-all"
          >
            Checkout
          </button>
          <button
            onClick={clearCart}
            className="w-full py-1.5 rounded text-xs text-red-400/60 hover:text-red-400 border border-red-400/20 hover:border-red-400/50 transition-all"
          >
            Clear Cart
          </button>
        </div>
      )}

      {showCheckout && <CheckoutModal onClose={() => setShowCheckout(false)} />}
    </div>
  );
}

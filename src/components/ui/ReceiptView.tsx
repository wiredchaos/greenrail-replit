import { Receipt } from '../../models';
import { formatCurrency, formatDate } from '../../utils/format';

interface ReceiptViewProps {
  receipt: Receipt;
  onNewSale: () => void;
}

export function ReceiptView({ receipt, onNewSale }: ReceiptViewProps) {
  const handlePrint = () => {
    console.log('Print receipt:', receipt);
    window.print();
  };

  return (
    <div className="p-6 font-mono text-sm max-w-sm mx-auto">
      <div className="text-center mb-4">
        <div className="text-xl font-bold text-cyan-400 neon-text">GREENRAIL POS</div>
        <div className="text-gray-400 text-xs">3D Point of Sale System</div>
        <div className="text-gray-500 text-xs mt-1">Receipt #{receipt.id}</div>
        <div className="text-gray-500 text-xs">{formatDate(receipt.issuedAt)}</div>
      </div>

      <div className="border-t border-dashed border-gray-600 my-3" />

      <div className="space-y-1">
        {receipt.items.map(item => (
          <div key={item.id} className="flex justify-between">
            <span className="text-gray-300 truncate flex-1 mr-2">
              {item.quantity}x {item.productName}
              {item.discount > 0 && <span className="text-yellow-400"> (-{(item.discount * 100).toFixed(0)}%)</span>}
            </span>
            <span className="text-white">{formatCurrency(item.total)}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-dashed border-gray-600 my-3" />

      <div className="space-y-1">
        <div className="flex justify-between text-gray-400">
          <span>Subtotal</span><span>{formatCurrency(receipt.subtotal)}</span>
        </div>
        {receipt.discountTotal > 0 && (
          <div className="flex justify-between text-yellow-400">
            <span>Discount</span><span>-{formatCurrency(receipt.discountTotal)}</span>
          </div>
        )}
        <div className="flex justify-between text-gray-400">
          <span>Tax</span><span>{formatCurrency(receipt.taxTotal)}</span>
        </div>
        <div className="flex justify-between font-bold text-white text-base mt-2">
          <span>TOTAL</span><span className="text-cyan-400">{formatCurrency(receipt.total)}</span>
        </div>
        <div className="flex justify-between text-gray-400 text-xs">
          <span>Payment</span><span className="uppercase">{receipt.paymentMethod}</span>
        </div>
      </div>

      <div className="border-t border-dashed border-gray-600 my-3" />
      <div className="text-center text-gray-500 text-xs">Thank you for your purchase!</div>
      <div className="text-center text-gray-600 text-xs">Cashier: {receipt.cashierName}</div>

      <div className="flex gap-2 mt-6">
        <button onClick={handlePrint} className="neon-button flex-1 text-xs py-2">
          Print Receipt
        </button>
        <button onClick={onNewSale} className="neon-button neon-button-green flex-1 text-xs py-2">
          New Sale
        </button>
      </div>
    </div>
  );
}

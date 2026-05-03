import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventoryStore } from '../stores/inventoryStore';
import { useOrdersStore } from '../stores/ordersStore';

export function LandingPage() {
  const navigate = useNavigate();
  const products = useInventoryStore(s => s.products);
  const orders = useOrdersStore(s => s.orders);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, []);

  const todayOrders = orders.filter(o => {
    const d = new Date(o.createdAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  });

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #0d0d1a 0%, #0a0a0f 70%)' }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,245,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #00f5ff, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #ff00ff, transparent)' }} />

      <div className="relative z-10 text-center px-4">
        <div
          className="text-7xl md:text-9xl font-black mb-2 tracking-tighter"
          style={{
            color: '#00f5ff',
            textShadow: '0 0 20px #00f5ff, 0 0 40px #00f5ff, 0 0 80px #00f5ff, 0 0 120px #00f5ff',
            opacity: pulse ? 0.9 : 1,
            transition: 'opacity 2s ease',
          }}
        >
          GREENRAIL
        </div>
        <div
          className="text-3xl md:text-5xl font-bold mb-4 tracking-widest"
          style={{ color: '#ff00ff', textShadow: '0 0 20px #ff00ff, 0 0 40px #ff00ff' }}
        >
          POS
        </div>
        <div className="text-gray-400 text-lg mb-2 tracking-wider">3D Point of Sale System</div>
        <div className="text-gray-600 text-sm mb-12">Next-generation retail management</div>

        <button
          onClick={() => navigate('/pos')}
          className="px-12 py-4 text-xl font-bold uppercase tracking-widest transition-all duration-300 rounded"
          style={{
            border: '2px solid #00f5ff',
            color: '#00f5ff',
            background: 'rgba(0,245,255,0.05)',
            boxShadow: '0 0 30px rgba(0,245,255,0.3), inset 0 0 30px rgba(0,245,255,0.05)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,245,255,0.15)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 50px rgba(0,245,255,0.6), inset 0 0 30px rgba(0,245,255,0.1)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,245,255,0.05)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(0,245,255,0.3), inset 0 0 30px rgba(0,245,255,0.05)';
          }}
        >
          Enter POS
        </button>

        <div className="flex gap-8 mt-16 justify-center">
          {[
            { label: 'Products', value: products.length },
            { label: 'Orders Today', value: todayOrders.length },
            { label: 'Categories', value: 6 },
            { label: 'Customers', value: 5 },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold" style={{ color: '#00f5ff' }}>{stat.value}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

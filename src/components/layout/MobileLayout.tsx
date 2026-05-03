import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/pos', label: 'POS', icon: '🛒' },
  { path: '/orders', label: 'Orders', icon: '📋' },
  { path: '/inventory', label: 'Inventory', icon: '📦' },
  { path: '/customers', label: 'Customers', icon: '👤' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
];

export function MobileLayout({ children }: { children: ReactNode }) {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0f]">
      <div className="px-4 py-3 bg-black/60 border-b border-cyan-500/20 text-center">
        <span className="text-cyan-400 font-bold text-sm neon-text">GREENRAIL POS</span>
      </div>
      <main className="flex-1 overflow-y-auto pb-16">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 flex bg-black/90 border-t border-cyan-500/20 backdrop-blur">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex-1 flex flex-col items-center py-2 text-xs transition-all ${
              location.pathname === item.path ? 'text-cyan-400' : 'text-gray-500'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

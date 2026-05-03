import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/pos', label: 'POS', icon: '🛒' },
  { path: '/orders', label: 'Orders', icon: '📋' },
  { path: '/inventory', label: 'Inventory', icon: '📦' },
  { path: '/customers', label: 'Customers', icon: '👤' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
];

export function MainLayout({ children }: { children: ReactNode }) {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0f]">
      <nav className="flex items-center gap-1 px-4 py-2 bg-black/60 border-b border-cyan-500/20 backdrop-blur shrink-0">
        <Link to="/" className="text-cyan-400 font-bold text-sm neon-text mr-4">GREENRAIL POS</Link>
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
              location.pathname === item.path
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                : 'text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10'
            }`}
          >
            <span className="mr-1">{item.icon}</span>{item.label}
          </Link>
        ))}
      </nav>
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}

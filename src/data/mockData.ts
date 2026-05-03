import { Category, Product, Customer, Order, InventoryEntry, Receipt } from '../models';

export const categories: Category[] = [
  { id: 'cat-1', name: 'Electronics', icon: '⚡', color: '#00f5ff' },
  { id: 'cat-2', name: 'Food & Bev', icon: '🍔', color: '#ff6b35' },
  { id: 'cat-3', name: 'Apparel', icon: '👕', color: '#ff00ff' },
  { id: 'cat-4', name: 'Home & Garden', icon: '🏡', color: '#00ff88' },
  { id: 'cat-5', name: 'Sports', icon: '⚽', color: '#ffdd00' },
  { id: 'cat-6', name: 'Beauty', icon: '💄', color: '#ff69b4' },
];

export const products: Product[] = [
  { id: 'p-1', name: 'Wireless Headphones', categoryId: 'cat-1', price: 89.99, sku: 'EL-001', description: 'Premium noise-cancelling wireless headphones', stock: 25, imageColor: '#00f5ff', taxRate: 0.08 },
  { id: 'p-2', name: 'Smart Watch Pro', categoryId: 'cat-1', price: 299.99, sku: 'EL-002', description: 'Advanced smartwatch with health monitoring', stock: 12, imageColor: '#00ccdd', taxRate: 0.08 },
  { id: 'p-3', name: 'USB-C Hub', categoryId: 'cat-1', price: 49.99, sku: 'EL-003', description: '7-in-1 USB-C hub with HDMI and ethernet', stock: 40, imageColor: '#0088ff', taxRate: 0.08 },
  { id: 'p-4', name: 'Artisan Coffee', categoryId: 'cat-2', price: 6.99, sku: 'FB-001', description: 'Single origin Ethiopian pour-over coffee', stock: 100, imageColor: '#8b4513', taxRate: 0.05 },
  { id: 'p-5', name: 'Green Smoothie', categoryId: 'cat-2', price: 8.49, sku: 'FB-002', description: 'Organic kale, spinach, apple smoothie', stock: 50, imageColor: '#00cc44', taxRate: 0.05 },
  { id: 'p-6', name: 'Energy Bar Pack', categoryId: 'cat-2', price: 12.99, sku: 'FB-003', description: 'Pack of 6 protein energy bars', stock: 75, imageColor: '#cc8800', taxRate: 0.05 },
  { id: 'p-7', name: 'Neon Hoodie', categoryId: 'cat-3', price: 65.00, sku: 'AP-001', description: 'Cyberpunk-style neon trim hoodie', stock: 30, imageColor: '#ff00ff', taxRate: 0.07 },
  { id: 'p-8', name: 'Grid Tee', categoryId: 'cat-3', price: 29.99, sku: 'AP-002', description: 'Minimalist grid pattern tee shirt', stock: 60, imageColor: '#dd00dd', taxRate: 0.07 },
  { id: 'p-9', name: 'Tech Joggers', categoryId: 'cat-3', price: 55.00, sku: 'AP-003', description: 'Moisture-wicking smart jogger pants', stock: 20, imageColor: '#aa00aa', taxRate: 0.07 },
  { id: 'p-10', name: 'LED Plant Pot', categoryId: 'cat-4', price: 34.99, sku: 'HG-001', description: 'Self-watering pot with LED grow lights', stock: 18, imageColor: '#00ff88', taxRate: 0.08 },
  { id: 'p-11', name: 'Smart Diffuser', categoryId: 'cat-4', price: 45.00, sku: 'HG-002', description: 'App-controlled aromatherapy diffuser', stock: 22, imageColor: '#00cc66', taxRate: 0.08 },
  { id: 'p-12', name: 'Seed Kit Pro', categoryId: 'cat-4', price: 24.99, sku: 'HG-003', description: 'Heirloom vegetable seed collection', stock: 55, imageColor: '#009944', taxRate: 0.03 },
  { id: 'p-13', name: 'Resistance Bands', categoryId: 'cat-5', price: 19.99, sku: 'SP-001', description: 'Set of 5 resistance band levels', stock: 80, imageColor: '#ffdd00', taxRate: 0.08 },
  { id: 'p-14', name: 'Yoga Mat Pro', categoryId: 'cat-5', price: 59.99, sku: 'SP-002', description: 'Non-slip 6mm thick yoga mat', stock: 35, imageColor: '#ccaa00', taxRate: 0.08 },
  { id: 'p-15', name: 'Smart Water Bottle', categoryId: 'cat-5', price: 39.99, sku: 'SP-003', description: 'Temperature tracking hydration bottle', stock: 45, imageColor: '#ff8800', taxRate: 0.08 },
  { id: 'p-16', name: 'Glow Serum', categoryId: 'cat-6', price: 48.00, sku: 'BE-001', description: 'Vitamin C brightening face serum', stock: 40, imageColor: '#ff69b4', taxRate: 0.06 },
  { id: 'p-17', name: 'Neon Lip Set', categoryId: 'cat-6', price: 22.00, sku: 'BE-002', description: 'Bold neon lip color collection (6 shades)', stock: 28, imageColor: '#ff1493', taxRate: 0.06 },
  { id: 'p-18', name: 'Hydra Mask', categoryId: 'cat-6', price: 15.99, sku: 'BE-003', description: 'Deep hydration overnight face mask', stock: 60, imageColor: '#cc0066', taxRate: 0.06 },
];

export const customers: Customer[] = [
  { id: 'cust-1', name: 'Alex Rivera', email: 'alex@example.com', phone: '+1-555-0101', credits: 120.00, totalSpent: 1240.50, orderCount: 12, joinedAt: '2024-01-15' },
  { id: 'cust-2', name: 'Sam Chen', email: 'sam@example.com', phone: '+1-555-0102', credits: 75.50, totalSpent: 890.00, orderCount: 8, joinedAt: '2024-02-20' },
  { id: 'cust-3', name: 'Jordan Lee', email: 'jordan@example.com', phone: '+1-555-0103', credits: 200.00, totalSpent: 2350.75, orderCount: 21, joinedAt: '2023-11-10' },
  { id: 'cust-4', name: 'Morgan Davis', email: 'morgan@example.com', phone: '+1-555-0104', credits: 30.00, totalSpent: 445.25, orderCount: 5, joinedAt: '2024-04-01' },
  { id: 'cust-5', name: 'Casey Kim', email: 'casey@example.com', phone: '+1-555-0105', credits: 0.00, totalSpent: 125.00, orderCount: 2, joinedAt: '2024-06-15' },
];

export const orders: Order[] = [
  {
    id: 'ord-001', customerId: 'cust-1',
    items: [
      { id: 'oi-1', productId: 'p-1', productName: 'Wireless Headphones', quantity: 1, unitPrice: 89.99, discount: 0, total: 89.99 },
      { id: 'oi-2', productId: 'p-4', productName: 'Artisan Coffee', quantity: 2, unitPrice: 6.99, discount: 0, total: 13.98 },
    ],
    subtotal: 103.97, taxTotal: 7.90, discountTotal: 0, total: 111.87,
    payment: { id: 'pay-1', orderId: 'ord-001', method: 'card', amount: 111.87, status: 'completed', timestamp: '2025-01-10T09:30:00Z' },
    status: 'completed', createdAt: '2025-01-10T09:30:00Z', receiptId: 'rec-001',
  },
  {
    id: 'ord-002', customerId: 'cust-2',
    items: [
      { id: 'oi-3', productId: 'p-7', productName: 'Neon Hoodie', quantity: 1, unitPrice: 65.00, discount: 0.1, total: 58.50 },
    ],
    subtotal: 65.00, taxTotal: 4.10, discountTotal: 6.50, total: 62.60,
    payment: { id: 'pay-2', orderId: 'ord-002', method: 'cash', amount: 62.60, status: 'completed', timestamp: '2025-01-10T10:15:00Z' },
    status: 'completed', createdAt: '2025-01-10T10:15:00Z', receiptId: 'rec-002',
  },
  {
    id: 'ord-003', customerId: 'cust-3',
    items: [
      { id: 'oi-4', productId: 'p-2', productName: 'Smart Watch Pro', quantity: 1, unitPrice: 299.99, discount: 0, total: 299.99 },
      { id: 'oi-5', productId: 'p-16', productName: 'Glow Serum', quantity: 2, unitPrice: 48.00, discount: 0, total: 96.00 },
    ],
    subtotal: 395.99, taxTotal: 31.04, discountTotal: 0, total: 427.03,
    payment: { id: 'pay-3', orderId: 'ord-003', method: 'crypto', amount: 427.03, status: 'completed', timestamp: '2025-01-10T11:00:00Z' },
    status: 'completed', createdAt: '2025-01-10T11:00:00Z', receiptId: 'rec-003',
  },
  {
    id: 'ord-004',
    items: [
      { id: 'oi-6', productId: 'p-13', productName: 'Resistance Bands', quantity: 2, unitPrice: 19.99, discount: 0, total: 39.98 },
      { id: 'oi-7', productId: 'p-14', productName: 'Yoga Mat Pro', quantity: 1, unitPrice: 59.99, discount: 0, total: 59.99 },
    ],
    subtotal: 99.97, taxTotal: 7.80, discountTotal: 0, total: 107.77,
    status: 'pending', createdAt: '2025-01-10T12:45:00Z',
  },
  {
    id: 'ord-005', customerId: 'cust-4',
    items: [
      { id: 'oi-8', productId: 'p-10', productName: 'LED Plant Pot', quantity: 1, unitPrice: 34.99, discount: 0, total: 34.99 },
    ],
    subtotal: 34.99, taxTotal: 2.80, discountTotal: 0, total: 37.79,
    payment: { id: 'pay-5', orderId: 'ord-005', method: 'credits', amount: 37.79, status: 'completed', timestamp: '2025-01-10T13:20:00Z' },
    status: 'completed', createdAt: '2025-01-10T13:20:00Z', receiptId: 'rec-004',
  },
  {
    id: 'ord-006', customerId: 'cust-1',
    items: [
      { id: 'oi-9', productId: 'p-5', productName: 'Green Smoothie', quantity: 3, unitPrice: 8.49, discount: 0, total: 25.47 },
    ],
    subtotal: 25.47, taxTotal: 1.27, discountTotal: 0, total: 26.74,
    payment: { id: 'pay-6', orderId: 'ord-006', method: 'card', amount: 26.74, status: 'completed', timestamp: '2025-01-10T14:00:00Z' },
    status: 'completed', createdAt: '2025-01-10T14:00:00Z',
  },
  {
    id: 'ord-007', customerId: 'cust-5',
    items: [
      { id: 'oi-10', productId: 'p-17', productName: 'Neon Lip Set', quantity: 1, unitPrice: 22.00, discount: 0, total: 22.00 },
      { id: 'oi-11', productId: 'p-18', productName: 'Hydra Mask', quantity: 2, unitPrice: 15.99, discount: 0, total: 31.98 },
    ],
    subtotal: 53.98, taxTotal: 3.24, discountTotal: 0, total: 57.22,
    payment: { id: 'pay-7', orderId: 'ord-007', method: 'cash', amount: 57.22, status: 'completed', timestamp: '2025-01-10T14:30:00Z' },
    status: 'completed', createdAt: '2025-01-10T14:30:00Z',
  },
  {
    id: 'ord-008',
    items: [
      { id: 'oi-12', productId: 'p-3', productName: 'USB-C Hub', quantity: 1, unitPrice: 49.99, discount: 0, total: 49.99 },
    ],
    subtotal: 49.99, taxTotal: 4.00, discountTotal: 0, total: 53.99,
    status: 'cancelled', createdAt: '2025-01-10T15:00:00Z',
  },
  {
    id: 'ord-009', customerId: 'cust-2',
    items: [
      { id: 'oi-13', productId: 'p-8', productName: 'Grid Tee', quantity: 2, unitPrice: 29.99, discount: 0, total: 59.98 },
      { id: 'oi-14', productId: 'p-9', productName: 'Tech Joggers', quantity: 1, unitPrice: 55.00, discount: 0.05, total: 52.25 },
    ],
    subtotal: 114.98, taxTotal: 7.88, discountTotal: 2.75, total: 120.11,
    payment: { id: 'pay-9', orderId: 'ord-009', method: 'card', amount: 120.11, status: 'completed', timestamp: '2025-01-10T16:00:00Z' },
    status: 'completed', createdAt: '2025-01-10T16:00:00Z',
  },
  {
    id: 'ord-010', customerId: 'cust-3',
    items: [
      { id: 'oi-15', productId: 'p-11', productName: 'Smart Diffuser', quantity: 1, unitPrice: 45.00, discount: 0, total: 45.00 },
    ],
    subtotal: 45.00, taxTotal: 3.60, discountTotal: 0, total: 48.60,
    status: 'refunded', createdAt: '2025-01-10T17:00:00Z',
  },
];

export const inventory: InventoryEntry[] = products.map(p => ({
  productId: p.id,
  productName: p.name,
  sku: p.sku,
  stock: p.stock,
  lowStockThreshold: 10,
  lastUpdated: new Date().toISOString(),
}));

export const receipts: Receipt[] = [
  {
    id: 'rec-001', orderId: 'ord-001', customerId: 'cust-1',
    items: orders[0].items,
    subtotal: 103.97, taxTotal: 7.90, discountTotal: 0, total: 111.87,
    paymentMethod: 'card', issuedAt: '2025-01-10T09:30:00Z', cashierName: 'System',
  },
  {
    id: 'rec-002', orderId: 'ord-002', customerId: 'cust-2',
    items: orders[1].items,
    subtotal: 65.00, taxTotal: 4.10, discountTotal: 6.50, total: 62.60,
    paymentMethod: 'cash', issuedAt: '2025-01-10T10:15:00Z', cashierName: 'System',
  },
  {
    id: 'rec-003', orderId: 'ord-003', customerId: 'cust-3',
    items: orders[2].items,
    subtotal: 395.99, taxTotal: 31.04, discountTotal: 0, total: 427.03,
    paymentMethod: 'crypto', issuedAt: '2025-01-10T11:00:00Z', cashierName: 'System',
  },
  {
    id: 'rec-004', orderId: 'ord-005', customerId: 'cust-4',
    items: orders[4].items,
    subtotal: 34.99, taxTotal: 2.80, discountTotal: 0, total: 37.79,
    paymentMethod: 'credits', issuedAt: '2025-01-10T13:20:00Z', cashierName: 'System',
  },
];

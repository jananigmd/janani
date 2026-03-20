import React, { useState, useMemo } from 'react';
import "./App.css";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Settings, 
  Plus, 
  Search, 
  Bell, 
  Edit3, 
  Trash2, 
  Box,
  CheckCircle2,
  AlertCircle,
  X,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  DollarSign
} from 'lucide-react';

// --- Professional Constants & Mock Data ---
const CATEGORIES = ['Electronics', 'Fashion', 'Home & Garden', 'Beauty', 'Sports'];

const INITIAL_PRODUCTS = [
  { id: '1', name: 'Ultra-Quiet Standing Desk', sku: 'DSK-001', category: 'Home & Garden', price: 450.00, stock: 15, status: 'Active' },
  { id: '2', name: 'Pro Wireless Earbuds', sku: 'AUD-99', category: 'Electronics', price: 129.00, stock: 0, status: 'Out of Stock' },
  { id: '3', name: 'Cotton Minimalist Tee', sku: 'TSH-BLK', category: 'Fashion', price: 25.00, stock: 142, status: 'Active' },
  { id: '4', name: '4K Mirrorless Camera', sku: 'CAM-4K', category: 'Electronics', price: 899.00, stock: 4, status: 'Low Stock' },
];

const INITIAL_ORDERS = [
  { id: '#1092', customer: 'Marcus Finn', date: '2026-03-20', total: 450.00, status: 'Processing', method: 'Stripe' },
  { id: '#1091', customer: 'Lena Rivers', date: '2026-03-19', total: 129.00, status: 'Shipped', method: 'PayPal' },
  { id: '#1090', customer: 'Sarah Chen', date: '2026-03-19', total: 25.00, status: 'Delivered', method: 'Apple Pay' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, change, trend, icon: Icon, color }) => (
  <div className="stat-card">
    <div className="stat-header">
      <div className="icon-box" style={{ backgroundColor: `${color}15`, color: color }}>
        <Icon size={24} />
      </div>
      <div className={`trend ${trend === 'up' ? 'trend-up' : 'trend-down'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <div className="stat-content">
      <h3 className="stat-value">{value}</h3>
      <p className="stat-title">{title}</p>
    </div>
  </div>
);

const StatusPill = ({ status }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Active': return 'pill-active';
      case 'Low Stock': return 'pill-low-stock';
      case 'Out of Stock': return 'pill-out-of-stock';
      case 'Processing': return 'pill-processing';
      case 'Shipped': return 'pill-shipped';
      case 'Delivered': return 'pill-delivered';
      default: return '';
    }
  };

  return (
    <span className={`pill ${getStatusClass(status)}`}>
      {status}
    </span>
  );
};

// --- Main Application ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({ name: '', sku: '', category: 'Electronics', price: '', stock: '' });
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message, type = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 4000);
  };

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({ ...product });
    } else {
      setEditingProduct(null);
      setFormData({ name: '', sku: '', category: 'Electronics', price: '', stock: '' });
    }
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const status = formData.stock <= 0 ? 'Out of Stock' : formData.stock <= 10 ? 'Low Stock' : 'Active';
    
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...formData, id: p.id, status } : p));
      addNotification('Product updated successfully');
    } else {
      const newProduct = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        status
      };
      setProducts([newProduct, ...products]);
      addNotification('New product added to inventory');
    }
    setIsModalOpen(false);
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    addNotification('Product removed from inventory', 'error');
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.sku.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-area">
          <div className="logo-icon"><Box size={20} /></div>
          <span className="logo-text">Vortex</span>
        </div>

        <nav className="nav">
          <p className="nav-section-label">Core Management</p>
          <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} activeTab={activeTab} setActiveTab={setActiveTab} />
          <NavItem id="inventory" label="Inventory" icon={Package} activeTab={activeTab} setActiveTab={setActiveTab} />
          <NavItem id="orders" label="Orders" icon={ShoppingCart} activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <div style={{ marginTop: '32px' }}>
            <p className="nav-section-label">Support & Settings</p>
            <button className="nav-button">
              <Settings size={18} /> Store Settings
            </button>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="user-badge">
            <div className="avatar">JD</div>
            <div>
              <p className="user-name">Jane's Boutique</p>
              <p className="user-role">Verified Seller</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        <header className="header">
          <div className="search-wrapper">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="header-actions">
            <button className="icon-btn"><Bell size={20} /></button>
            <div className="divider"></div>
            <button onClick={() => handleOpenModal()} className="primary-btn">
              <Plus size={18} /> Add Product
            </button>
          </div>
        </header>

        <div className="content">
          {activeTab === 'dashboard' && (
            <div className="view">
              <header className="view-header">
                <div>
                  <h1 className="h1">Executive Summary</h1>
                  <p className="subtitle">Weekly business performance snapshot.</p>
                </div>
              </header>

              <div className="stats-grid">
                <StatCard title="Total Revenue" value="$42,950" change="12.5%" trend="up" icon={DollarSign} color="#10b981" />
                <StatCard title="Orders" value="1,240" change="8.2%" trend="up" icon={ShoppingCart} color="#6366f1" />
                <StatCard title="Customers" value="+245" change="2.4%" trend="down" icon={Users} color="#a855f7" />
                <StatCard title="Inventory" value="$18,200" change="5.1%" trend="up" icon={Package} color="#f59e0b" />
              </div>

              <div className="dashboard-grid">
                <div className="card">
                  <div className="card-header">
                    <h2 className="h2">Recent Transactions</h2>
                  </div>
                  <div className="table-wrapper">
                    <table className="table">
                      <thead>
                        <tr>
                          <th className="th">ID</th>
                          <th className="th">Customer</th>
                          <th className="th">Total</th>
                          <th className="th">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map(order => (
                          <tr key={order.id} className="tr">
                            <td className="td-bold">{order.id}</td>
                            <td className="td">{order.customer}</td>
                            <td className="td-bold">${order.total.toFixed(2)}</td>
                            <td className="td"><StatusPill status={order.status} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <h2 className="h2">Stock Alerts</h2>
                    <AlertCircle color="#f59e0b" size={20} />
                  </div>
                  <div className="alert-list">
                    {products.filter(p => p.stock <= 10).map(p => (
                      <div key={p.id} className="alert-item">
                        <div className="alert-info">
                          <div className="dot" style={{ backgroundColor: p.stock === 0 ? '#ef4444' : '#f59e0b' }}></div>
                          <div>
                            <p className="alert-name">{p.name}</p>
                            <p className="alert-sku">{p.sku}</p>
                          </div>
                        </div>
                        <span className="alert-stock">{p.stock} left</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="view">
              <header className="inventory-header">
                <div>
                  <h1 className="h1">Product Catalog</h1>
                  <p className="subtitle">Manage and scale your inventory.</p>
                </div>
                {/* <button className="secondary-btn"><Filter size={16} /> Filter</button> */}
              </header>

              <div className="card">
                <table className="table">
                  <thead>
                    <tr>
                      <th className="th">Product Details</th>
                      <th className="th">Category</th>
                      <th className="th">Price</th>
                      <th className="th">Stock</th>
                      <th className="th">Status</th>
                      <th className="th text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map(product => (
                      <tr key={product.id} className="tr">
                        <td className="td">
                          <div className="product-cell">
                            <div className="product-icon"><Package size={18} /></div>
                            <div>
                              <p className="td-bold">{product.name}</p>
                              <p className="alert-sku">{product.sku}</p>
                            </div>
                          </div>
                        </td>
                        <td className="td">{product.category}</td>
                        <td className="td-bold">${product.price.toFixed(2)}</td>
                        <td className="td">{product.stock} units</td>
                        <td className="td"><StatusPill status={product.status} /></td>
                        <td className="td text-right">
                          <button onClick={() => handleOpenModal(product)} className="action-btn"><Edit3 size={16} /></button>
                          <button onClick={() => handleDeleteProduct(product.id)} className="action-btn action-delete"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

         {/* Orders View */}
{activeTab === 'orders' && (
  <div className="view">
    <header className="view-header">
      <div>
        <h1 className="h1">Order Management</h1>
        <p className="subtitle">Track, fulfill, and manage customer purchases.</p>
      </div>
      <div className="header-actions">
      </div>
    </header>

    <div className="card">
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th className="th">Order ID</th>
              <th className="th">Customer</th>
              <th className="th">Date</th>
              <th className="th">Amount</th>
              <th className="th">Payment</th>
              <th className="th">Status</th>
              <th className="th text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="tr">
                <td className="td-bold">{order.id}</td>
                <td className="td">
                  <div className="user-info-cell">
                    <span className="user-name-text">{order.customer}</span>
                  </div>
                </td>
                <td className="td">{order.date}</td>
                <td className="td-bold">${order.total.toFixed(2)}</td>
                <td className="td">
                  <span className="payment-method">{order.method}</span>
                </td>
                <td className="td">
                  <StatusPill status={order.status} />
                </td>
                <td className="td text-right">
                  <button className="action-btn">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
)}
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2 className="h2">{editingProduct ? 'Update Product' : 'Add New Product'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="close-btn"><X size={20} /></button>
            </div>
            <form onSubmit={handleSaveProduct} className="form">
              <div className="form-grid">
                <div className="span-2">
                  <label className="label">Product Name</label>
                  <input required className="input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="label">SKU</label>
                  <input required className="input" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
                </div>
                <div>
                  <label className="label">Category</label>
                  <select className="input" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Price ($)</label>
                  <input type="number" step="0.01" required className="input" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
                </div>
                <div>
                  <label className="label">Stock Level</label>
                  <input type="number" required className="input" value={formData.stock} onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setIsModalOpen(false)} className="secondary-btn">Cancel</button>
                <button type="submit" className="primary-btn">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Notifications */}
      <div className="notification-container">
        {notifications.map(n => (
          <div key={n.id} className="notification" style={{ backgroundColor: n.type === 'success' ? '#6366f1' : '#ef4444' }}>
            {n.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            {n.message}
          </div>
        ))}
      </div>
    </div>
  );
}

const NavItem = ({ id, label, icon: Icon, activeTab, setActiveTab }) => (
  <button 
    onClick={() => setActiveTab(id)}
    className={`nav-button ${activeTab === id ? 'active' : ''}`}
  >
    <Icon size={18} /> {label}
  </button>
);
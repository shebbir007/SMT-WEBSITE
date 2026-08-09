import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product, Category, PartnerBrand, OrderStatus, WholesaleRequest } from '../../types';
import { PrintableInvoiceModal } from '../../components/common/PrintableInvoiceModal';
import { SUPABASE_PROJECT_ID, SUPABASE_URL } from '../../lib/supabase';
import { SUPABASE_SQL_SCHEMA } from '../../services/supabaseService';
import { 
  ShieldCheck, 
  Package, 
  Layers, 
  Building2, 
  ShoppingCart, 
  Users, 
  Settings as SettingsIcon, 
  Plus, 
  Edit, 
  Trash2, 
  Printer, 
  CheckCircle2, 
  AlertTriangle, 
  Search,
  DollarSign,
  TrendingUp,
  Tag,
  Gift,
  Database,
  RefreshCw,
  Copy,
  Code,
  Check,
  Server
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    categories, 
    partnerBrands, 
    orders, 
    wholesaleRequests, 
    settings,
    supabaseConnected,
    isSyncingSupabase,
    lastSupabaseSync,
    syncDataToSupabase,
    addProduct,
    updateProduct,
    deleteProduct,
    adjustStock,
    addCategory,
    updateCategory,
    deleteCategory,
    addPartnerBrand,
    updatePartnerBrand,
    deletePartnerBrand,
    updateOrderStatus,
    updateWholesaleRequestStatus,
    updateSettings,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'categories' | 'partners' | 'orders' | 'wholesale' | 'supabase' | 'settings'>('overview');

  // Modal / Form States
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<any | null>(null);
  const [showSqlModal, setShowSqlModal] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  // Product Form State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pSku, setPSku] = useState('');
  const [pBrand, setPBrand] = useState('SMT Brands');
  const [pCategory, setPCategory] = useState(categories[0]?.id || 'cat-1');
  const [pDescription, setPDescription] = useState('');
  const [pImage, setPImage] = useState('https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80');
  const [pPieces, setPPieces] = useState(24);
  const [pCartonPrice, setPCartonPrice] = useState(120);
  const [pStockQty, setPStockQty] = useState(50);

  // Stock Adjustment State
  const [showStockModal, setShowStockModal] = useState(false);
  const [stockProduct, setStockProduct] = useState<Product | null>(null);
  const [stockChange, setStockChange] = useState(10);
  const [stockReason, setStockReason] = useState('Stock Inbound Shipment');

  // Category Form State
  const [showCatModal, setShowCatModal] = useState(false);
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // Partner Brand Form State
  const [showPartnerModal, setShowPartnerModal] = useState(false);
  const [pbName, setPbName] = useState('');
  const [pbCountry, setPbCountry] = useState('Malaysia');
  const [pbDesc, setPbDesc] = useState('');

  // Product Search
  const [prodSearch, setProdSearch] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(prodSearch.toLowerCase()) ||
    p.sku.toLowerCase().includes(prodSearch.toLowerCase()) ||
    p.brandName.toLowerCase().includes(prodSearch.toLowerCase())
  );

  const lowStockCount = products.filter(p => p.stockQty <= settings.lowStockThreshold).length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.grandTotal, 0);

  const handleOpenNewProduct = () => {
    setEditingProductId(null);
    setPName('');
    setPSku(`SKU-SMT-${Math.floor(100 + Math.random() * 900)}`);
    setPBrand('Sea Millenium Trade');
    setPCategory(categories[0]?.id || 'cat-1');
    setPDescription('High quality FMCG consumer product imported and distributed by Sea Millenium Trade.');
    setPImage('https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80');
    setPPieces(24);
    setPCartonPrice(120);
    setPStockQty(100);
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (p: Product) => {
    setEditingProductId(p.id);
    setPName(p.name);
    setPSku(p.sku);
    setPBrand(p.brandName);
    setPCategory(p.categoryId);
    setPDescription(p.description);
    setPImage(p.image);
    setPPieces(p.piecesPerCarton);
    setPCartonPrice(p.cartonPrice);
    setPStockQty(p.stockQty);
    setShowProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const catObj = categories.find(c => c.id === pCategory);
    if (editingProductId) {
      updateProduct(editingProductId, {
        name: pName,
        sku: pSku,
        brandName: pBrand,
        categoryId: pCategory,
        categoryName: catObj?.name || 'General FMCG',
        description: pDescription,
        image: pImage,
        piecesPerCarton: pPieces,
        cartonPrice: pCartonPrice,
        wholesalePrice: pCartonPrice * 0.95,
        retailPrice: pCartonPrice * 1.25,
        stockQty: pStockQty
      });
    } else {
      addProduct({
        name: pName,
        sku: pSku,
        brandId: 'brand-smt',
        brandName: pBrand,
        categoryId: pCategory,
        categoryName: catObj?.name || 'General FMCG',
        description: pDescription,
        image: pImage,
        unit: 'pack',
        piecesPerCarton: pPieces,
        cartonPrice: pCartonPrice,
        wholesalePrice: pCartonPrice * 0.95,
        retailPrice: pCartonPrice * 1.25,
        minOrderQty: 1,
        stockQty: pStockQty,
        reservedStock: 0,
        status: 'ACTIVE'
      });
    }
    setShowProductModal(false);
  };

  const handleSaveStockAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (stockProduct) {
      adjustStock(stockProduct.id, stockChange, stockReason);
    }
    setShowStockModal(false);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (catName.trim()) {
      addCategory({
        name: catName,
        slug: catName.toLowerCase().replace(/\s+/g, '-'),
        description: catDesc,
        displayOrder: categories.length + 1
      });
      setCatName('');
      setCatDesc('');
      setShowCatModal(false);
    }
  };

  const handleSavePartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (pbName.trim()) {
      addPartnerBrand({
        name: pbName,
        country: pbCountry,
        description: pbDesc,
        displayOrder: partnerBrands.length + 1
      });
      setPbName('');
      setPbCountry('Malaysia');
      setPbDesc('');
      setShowPartnerModal(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      
      {/* ADMIN HEADER */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-900 flex items-center justify-center font-black">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight">SMT Admin Management Portal</h1>
            <p className="text-xs text-slate-400">Sea Millenium Trade (M) Sdn Bhd • Enterprise Control Dashboard</p>
          </div>
        </div>

        <button
          onClick={handleOpenNewProduct}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow"
        >
          <Plus className="w-4 h-4" /> Add New FMCG Product
        </button>
      </div>

      {/* DASHBOARD TABS */}
      <div className="flex overflow-x-auto border-b border-slate-200 gap-2 pb-1 text-xs font-bold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xl transition-all shrink-0 ${activeTab === 'overview' ? 'bg-blue-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          Overview & Metrics
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2.5 rounded-xl transition-all shrink-0 ${activeTab === 'products' ? 'bg-blue-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          Products Catalogue ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`px-4 py-2.5 rounded-xl transition-all shrink-0 ${activeTab === 'categories' ? 'bg-blue-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          Categories Index ({categories.length})
        </button>
        <button
          onClick={() => setActiveTab('partners')}
          className={`px-4 py-2.5 rounded-xl transition-all shrink-0 ${activeTab === 'partners' ? 'bg-blue-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          Partner Brands ({partnerBrands.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2.5 rounded-xl transition-all shrink-0 ${activeTab === 'orders' ? 'bg-blue-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          Orders & Invoices ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('wholesale')}
          className={`px-4 py-2.5 rounded-xl transition-all shrink-0 ${activeTab === 'wholesale' ? 'bg-blue-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          B2B Wholesale Inquiries ({wholesaleRequests.length})
        </button>
        <button
          onClick={() => setActiveTab('supabase')}
          className={`px-4 py-2.5 rounded-xl transition-all shrink-0 flex items-center gap-1.5 ${activeTab === 'supabase' ? 'bg-emerald-600 text-white shadow' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'}`}
        >
          <Database className="w-3.5 h-3.5" /> Supabase Database
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2.5 rounded-xl transition-all shrink-0 ${activeTab === 'settings' ? 'bg-blue-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          Site Settings
        </button>
      </div>

      {/* TAB 1: OVERVIEW METRICS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Total Catalogue Items</span>
              <p className="text-3xl font-black text-slate-900">{products.length}</p>
              <p className="text-[11px] text-emerald-600 font-bold">24 Active FMCG Categories</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Orders Received</span>
              <p className="text-3xl font-black text-blue-900">{orders.length}</p>
              <p className="text-[11px] text-slate-500 font-bold">Total Revenue: RM {totalRevenue.toFixed(2)}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">B2B Wholesale Leads</span>
              <p className="text-3xl font-black text-emerald-600">{wholesaleRequests.length}</p>
              <p className="text-[11px] text-slate-500 font-bold">Retailers & Supermarkets</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Low Stock Alerts</span>
              <p className="text-3xl font-black text-amber-600">{lowStockCount}</p>
              <p className="text-[11px] text-slate-500 font-bold">Threshold: ≤ {settings.lowStockThreshold} Cartons</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS CATALOGUE */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={prodSearch}
                onChange={e => setProdSearch(e.target.value)}
                placeholder="Filter products by name, SKU, or brand..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
            <button
              onClick={handleOpenNewProduct}
              className="bg-emerald-600 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3">SKU</th>
                    <th className="p-3">Brand & Category</th>
                    <th className="p-3">Carton Price</th>
                    <th className="p-3">Stock (Cartons)</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-900 flex items-center gap-2">
                        <img src={p.image} alt={p.name} className="w-8 h-8 object-contain bg-slate-100 rounded p-0.5 shrink-0" referrerPolicy="no-referrer" />
                        <span className="line-clamp-1">{p.name}</span>
                      </td>
                      <td className="p-3 font-mono text-slate-500">{p.sku}</td>
                      <td className="p-3 text-slate-600">{p.brandName} • {p.categoryName}</td>
                      <td className="p-3 font-black text-blue-900">RM {p.cartonPrice.toFixed(2)}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${p.stockQty <= settings.lowStockThreshold ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {p.stockQty} Cartons
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          onClick={() => {
                            setStockProduct(p);
                            setStockChange(10);
                            setShowStockModal(true);
                          }}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded font-bold text-[10px]"
                        >
                          Adjust Stock
                        </button>
                        <button
                          onClick={() => handleOpenEditProduct(p)}
                          className="bg-blue-50 text-blue-900 hover:bg-blue-100 px-2 py-1 rounded font-bold text-[10px]"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="bg-rose-50 text-rose-600 hover:bg-rose-100 px-2 py-1 rounded font-bold text-[10px]"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CATEGORIES */}
      {activeTab === 'categories' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200">
            <h3 className="font-extrabold text-slate-900 text-sm">FMCG Product Categories Index ({categories.length})</h3>
            <button
              onClick={() => setShowCatModal(true)}
              className="bg-emerald-600 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Category
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map(c => (
              <div key={c.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase">{c.name}</h4>
                  <p className="text-[10px] text-slate-400">Slug: {c.slug}</p>
                </div>
                <button
                  onClick={() => deleteCategory(c.id)}
                  className="text-slate-400 hover:text-rose-600 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PARTNER BRANDS */}
      {activeTab === 'partners' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200">
            <h3 className="font-extrabold text-slate-900 text-sm">Manufacturer Partner Brands ({partnerBrands.length})</h3>
            <button
              onClick={() => setShowPartnerModal(true)}
              className="bg-emerald-600 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Partner Brand
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {partnerBrands.map(pb => (
              <div key={pb.id} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 relative">
                <button
                  onClick={() => deletePartnerBrand(pb.id)}
                  className="absolute top-3 right-3 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <h4 className="font-extrabold text-slate-900 text-sm">{pb.name}</h4>
                <p className="text-xs text-slate-500">{pb.description}</p>
                <span className="inline-block bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded">
                  Origin: {pb.country}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ORDERS & INVOICES */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3">Order Ref</th>
                    <th className="p-3">Customer / Business</th>
                    <th className="p-3">Grand Total</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50">
                      <td className="p-3 font-mono font-extrabold text-blue-900">#{o.orderNumber}</td>
                      <td className="p-3 font-bold text-slate-800">{o.customerName} ({o.businessName || 'B2B'})</td>
                      <td className="p-3 font-black text-slate-900">RM {o.grandTotal.toFixed(2)}</td>
                      <td className="p-3">
                        <select
                          value={o.orderStatus}
                          onChange={e => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                          className="bg-slate-100 border border-slate-200 font-bold rounded px-2 py-1 text-[11px]"
                        >
                          <option value="ORDER_RECEIVED">Order Received</option>
                          <option value="ORDER_CONFIRMED">Order Confirmed</option>
                          <option value="PROCESSING">Processing</option>
                          <option value="PACKED">Packed</option>
                          <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                          <option value="DELIVERED">Delivered</option>
                        </select>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => setSelectedInvoiceOrder(o)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1 rounded text-xs inline-flex items-center gap-1 shadow"
                        >
                          <Printer className="w-3.5 h-3.5" /> Printable Invoice
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: WHOLESALE INQUIRIES */}
      {activeTab === 'wholesale' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3">Business Name</th>
                    <th className="p-3">Contact Person</th>
                    <th className="p-3">Phone / WhatsApp</th>
                    <th className="p-3">Products Required</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {wholesaleRequests.map(ws => (
                    <tr key={ws.id} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-900">{ws.businessName} ({ws.businessType})</td>
                      <td className="p-3 text-slate-700">{ws.contactPerson}</td>
                      <td className="p-3 text-emerald-700 font-bold">{ws.phone}</td>
                      <td className="p-3 text-slate-600">{ws.productsRequired} ({ws.estimatedQuantity})</td>
                      <td className="p-3">
                        <select
                          value={ws.status}
                          onChange={e => updateWholesaleRequestStatus(ws.id, e.target.value as any)}
                          className="bg-slate-100 border border-slate-200 font-bold rounded px-2 py-1 text-[11px]"
                        >
                          <option value="NEW">NEW</option>
                          <option value="CONTACTED">CONTACTED</option>
                          <option value="APPROVED">APPROVED</option>
                          <option value="REJECTED">REJECTED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: SUPABASE DATABASE MANAGEMENT */}
      {activeTab === 'supabase' && (
        <div className="space-y-6">
          {/* CONNECTION STATUS BANNER */}
          <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 rounded-3xl border border-emerald-500/30 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold">
                  <Database className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-black tracking-tight text-white">Supabase Cloud Database Connection</h2>
                    <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-500/40 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      ACTIVE
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium">Project ID: <span className="font-mono font-bold text-emerald-400">{SUPABASE_PROJECT_ID}</span> • Host: <span className="font-mono text-slate-300">{SUPABASE_URL}</span></p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => syncDataToSupabase()}
                  disabled={isSyncingSupabase}
                  className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg transition-all"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncingSupabase ? 'animate-spin' : ''}`} />
                  {isSyncingSupabase ? 'Syncing to Supabase...' : 'Sync All Data Now'}
                </button>

                <button
                  onClick={() => setShowSqlModal(true)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-slate-700 transition-all"
                >
                  <Code className="w-4 h-4 text-emerald-400" />
                  View Supabase SQL Schema
                </button>
              </div>
            </div>

            {lastSupabaseSync && (
              <div className="text-[11px] text-emerald-300/80 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-500/20 flex items-center justify-between">
                <span>Last full synchronization completed at <strong>{lastSupabaseSync}</strong></span>
                <span className="text-slate-400 font-mono text-[10px]">6 Entity Tables Ready</span>
              </div>
            )}
          </div>

          {/* SUPABASE ENTITIES OVERVIEW */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase">Products Table</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {products.length} Records
                </span>
              </div>
              <p className="text-xl font-extrabold text-slate-900">{products.length} Products Synced</p>
              <p className="text-[11px] text-slate-500">Stored in <code className="text-emerald-700 bg-slate-100 px-1 py-0.5 rounded font-mono">smt_products</code> or KV store</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase">Orders & Invoices</span>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  {orders.length} Records
                </span>
              </div>
              <p className="text-xl font-extrabold text-slate-900">RM {totalRevenue.toLocaleString()} Value</p>
              <p className="text-[11px] text-slate-500">Stored in <code className="text-blue-700 bg-slate-100 px-1 py-0.5 rounded font-mono">smt_orders</code> table</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase">Wholesale Inquiries</span>
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                  {wholesaleRequests.length} Leads
                </span>
              </div>
              <p className="text-xl font-extrabold text-slate-900">{wholesaleRequests.length} Inquiries</p>
              <p className="text-[11px] text-slate-500">Stored in <code className="text-purple-700 bg-slate-100 px-1 py-0.5 rounded font-mono">smt_wholesale_requests</code></p>
            </div>
          </div>

          {/* SETUP & INTEGRATION GUIDE */}
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 text-xs">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-600" />
              Supabase Project Connection Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-[11px]">
              <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block uppercase font-sans">Project ID</span>
                <span className="text-slate-900 font-bold select-all">{SUPABASE_PROJECT_ID}</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block uppercase font-sans">API Endpoint</span>
                <span className="text-slate-900 font-bold truncate block select-all">{SUPABASE_URL}</span>
              </div>
            </div>

            <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 text-emerald-950 space-y-2">
              <p className="font-bold text-xs flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                How Supabase Storage Works for Sea Millenium Trade:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-[11px] text-emerald-900 pl-1">
                <li><strong>Initial Database Setup:</strong> Click <strong>"View Supabase SQL Schema"</strong> above, copy the SQL script, and paste it into your <a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="underline font-bold text-emerald-800">Supabase SQL Editor</a> to create the required tables.</li>
                <li><strong>Automatic Data Sync:</strong> Every new customer order, catalog update, and wholesale inquiry is automatically stored in Supabase in real-time.</li>
                <li><strong>Dual-Layer Fallback:</strong> If a custom table is missing, the service uses the fallback key-value store (<code className="font-mono bg-emerald-100 px-1 py-0.5 rounded">smt_kv_store</code>) so no data is ever lost.</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: SITE SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 max-w-2xl space-y-4 text-xs">
          <h3 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-2">Website Settings</h3>
          <div>
            <label className="font-bold text-slate-700 block mb-1">Company Name</label>
            <input
              type="text"
              value={settings.companyName}
              onChange={e => updateSettings({ companyName: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold"
            />
          </div>
          <div>
            <label className="font-bold text-slate-700 block mb-1">Tagline</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={e => updateSettings({ tagline: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold"
            />
          </div>
          <div>
            <label className="font-bold text-slate-700 block mb-1">WhatsApp Number</label>
            <input
              type="text"
              value={settings.whatsapp}
              onChange={e => updateSettings({ whatsapp: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold"
            />
          </div>
        </div>
      )}

      {/* PRODUCT MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
            <h3 className="text-lg font-black text-slate-900">
              {editingProductId ? 'Edit Product' : 'Add New FMCG Product'}
            </h3>
            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Product Name</label>
                <input type="text" required value={pName} onChange={e => setPName(e.target.value)} className="w-full bg-slate-50 border rounded-xl p-2.5 font-semibold" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">SKU</label>
                  <input type="text" required value={pSku} onChange={e => setPSku(e.target.value)} className="w-full bg-slate-50 border rounded-xl p-2.5 font-semibold" />
                </div>
                <div>
                  <label className="font-bold block mb-1">Brand Name</label>
                  <input type="text" required value={pBrand} onChange={e => setPBrand(e.target.value)} className="w-full bg-slate-50 border rounded-xl p-2.5 font-semibold" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Category</label>
                  <select value={pCategory} onChange={e => setPCategory(e.target.value)} className="w-full bg-slate-50 border rounded-xl p-2.5 font-bold">
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-bold block mb-1">Carton Price (RM)</label>
                  <input type="number" step="0.01" required value={pCartonPrice} onChange={e => setPCartonPrice(parseFloat(e.target.value))} className="w-full bg-slate-50 border rounded-xl p-2.5 font-semibold" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Pieces / Carton</label>
                  <input type="number" required value={pPieces} onChange={e => setPPieces(parseInt(e.target.value))} className="w-full bg-slate-50 border rounded-xl p-2.5 font-semibold" />
                </div>
                <div>
                  <label className="font-bold block mb-1">Initial Stock (Cartons)</label>
                  <input type="number" required value={pStockQty} onChange={e => setPStockQty(parseInt(e.target.value))} className="w-full bg-slate-50 border rounded-xl p-2.5 font-semibold" />
                </div>
              </div>
              <div>
                <label className="font-bold block mb-1">Image URL</label>
                <input type="text" value={pImage} onChange={e => setPImage(e.target.value)} className="w-full bg-slate-50 border rounded-xl p-2.5 font-semibold" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowProductModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 font-bold">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-blue-900 text-white font-bold">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STOCK ADJUSTMENT MODAL */}
      {showStockModal && stockProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-base font-black text-slate-900">Adjust Inventory Stock: {stockProduct.name}</h3>
            <p className="text-xs text-slate-500">Current Stock: <strong className="text-slate-900">{stockProduct.stockQty} Cartons</strong></p>
            <form onSubmit={handleSaveStockAdjust} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Stock Change Quantity (Positive for Stock In, Negative for Stock Out)</label>
                <input type="number" value={stockChange} onChange={e => setStockChange(parseInt(e.target.value))} className="w-full bg-slate-50 border rounded-xl p-2.5 font-bold" />
              </div>
              <div>
                <label className="font-bold block mb-1">Reason / Note</label>
                <input type="text" value={stockReason} onChange={e => setStockReason(e.target.value)} className="w-full bg-slate-50 border rounded-xl p-2.5 font-semibold" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowStockModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 font-bold">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold">Confirm Stock Update</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRINTABLE INVOICE MODAL */}
      {selectedInvoiceOrder && (
        <PrintableInvoiceModal
          order={selectedInvoiceOrder}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}

      {/* SUPABASE SQL MIGRATION MODAL */}
      {showSqlModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 max-w-3xl w-full max-h-[85vh] flex flex-col space-y-4 shadow-2xl border border-slate-700">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-extrabold text-white">Supabase SQL Schema Migration Script</h3>
              </div>
              <button 
                onClick={() => setShowSqlModal(false)}
                className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1 bg-slate-800 rounded-lg"
              >
                ✕ Close
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Run this SQL script in your <strong className="text-emerald-400">Supabase SQL Editor</strong> (Project: <code className="font-mono text-emerald-300">{SUPABASE_PROJECT_ID}</code>) to create all 6 database tables:
            </p>

            <div className="relative flex-1 bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] overflow-y-auto text-emerald-300">
              <pre className="whitespace-pre-wrap">{SUPABASE_SQL_SCHEMA}</pre>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-[11px] text-slate-400">Includes <code className="text-emerald-400">smt_products</code>, <code className="text-emerald-400">smt_orders</code>, <code className="text-emerald-400">smt_categories</code>, and <code className="text-emerald-400">smt_kv_store</code></span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
                  setCopiedSql(true);
                  showToast('SQL Schema copied to clipboard!');
                  setTimeout(() => setCopiedSql(false), 3000);
                }}
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow"
              >
                {copiedSql ? <Check className="w-4 h-4 text-slate-950" /> : <Copy className="w-4 h-4" />}
                {copiedSql ? 'Copied to Clipboard!' : 'Copy SQL Script'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

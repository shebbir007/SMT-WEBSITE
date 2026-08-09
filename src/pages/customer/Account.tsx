import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/common/ProductCard';
import { Product } from '../../types';
import { User as UserIcon, Package, Heart, LogOut, ShieldCheck, MapPin, Phone, Mail, Building2, ExternalLink } from 'lucide-react';

interface AccountProps {
  initialTab?: string;
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const Account: React.FC<AccountProps> = ({
  initialTab = 'orders',
  onNavigate,
  onSelectProduct,
  onQuickView
}) => {
  const { currentUser, logout, orders, wishlist, products, settings } = useApp();
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'profile'>(
    initialTab === 'wishlist' ? 'wishlist' : 'orders'
  );

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <UserIcon className="w-12 h-12 text-slate-300 mx-auto" />
        <h2 className="text-xl font-black text-slate-900">Please Sign In</h2>
        <p className="text-xs text-slate-500">You need an active account to view your orders and wishlist.</p>
        <button
          onClick={() => onNavigate('/login')}
          className="bg-blue-900 text-white font-bold px-6 py-2.5 rounded-xl text-xs"
        >
          Sign In Now
        </button>
      </div>
    );
  }

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* USER PROFILE HEADER CARD */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white font-black text-2xl flex items-center justify-center shadow-lg">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black">{currentUser.name}</h1>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold px-2 py-0.5 rounded border border-emerald-500/30">
                {currentUser.role}
              </span>
            </div>
            <p className="text-xs text-slate-400">{currentUser.email} • {currentUser.businessName || 'Business Customer'}</p>
          </div>
        </div>

        <button
          onClick={() => {
            logout();
            onNavigate('/');
          }}
          className="bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/10 flex items-center gap-2 transition-colors"
        >
          <LogOut className="w-4 h-4 text-rose-400" /> Sign Out
        </button>
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex border-b border-slate-200 gap-4 text-xs font-bold">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 flex items-center gap-2 transition-colors ${
            activeTab === 'orders' ? 'border-b-2 border-blue-900 text-blue-900' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Package className="w-4 h-4" /> My Orders ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`pb-3 flex items-center gap-2 transition-colors ${
            activeTab === 'wishlist' ? 'border-b-2 border-blue-900 text-blue-900' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Heart className="w-4 h-4 text-rose-500" /> Saved Wishlist ({wishlist.length})
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-3 flex items-center gap-2 transition-colors ${
            activeTab === 'profile' ? 'border-b-2 border-blue-900 text-blue-900' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <UserIcon className="w-4 h-4" /> Account Details
        </button>
      </div>

      {/* TAB 1: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Package className="w-12 h-12 mx-auto mb-2 text-slate-300" />
              <p className="font-bold text-slate-700 text-sm">No orders found yet</p>
            </div>
          ) : (
            orders.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-xs font-extrabold text-blue-900">Order #{order.orderNumber}</span>
                    <span className="text-[11px] text-slate-400 block">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                    {order.orderStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  {order.items.map((i, idx) => (
                    <div key={idx} className="flex justify-between items-center text-slate-700">
                      <span>{i.productName} ({i.quantity} {i.unitType.toLowerCase()}s){i.focQuantity > 0 ? ` +${i.focQuantity} FOC` : ''}</span>
                      <span className="font-bold text-slate-900">RM {i.subtotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-black">
                  <span>Grand Total:</span>
                  <span className="text-base text-blue-900">RM {order.grandTotal.toFixed(2)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: WISHLIST */}
      {activeTab === 'wishlist' && (
        <div>
          {wishlistProducts.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Heart className="w-12 h-12 mx-auto mb-2 text-slate-300" />
              <p className="font-bold text-slate-700 text-sm">Your wishlist is empty</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {wishlistProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={onSelectProduct}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PROFILE */}
      {activeTab === 'profile' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 max-w-xl text-xs">
          <h3 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-2">Business Account Details</h3>
          <p><strong>Name:</strong> {currentUser.name}</p>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>Business Name:</strong> {currentUser.businessName || 'N/A'}</p>
          <p><strong>Customer Tier:</strong> {currentUser.customerType || 'RETAIL'}</p>
          <p><strong>Role:</strong> {currentUser.role}</p>
        </div>
      )}

    </div>
  );
};

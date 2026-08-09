import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole, CustomerType } from '../../types';
import { User as UserIcon, ShieldCheck, Key, Building2, CheckCircle2 } from 'lucide-react';

interface LoginProps {
  onNavigate: (path: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const { login, switchRole } = useApp();

  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('CUSTOMER');
  const [customerType, setCustomerType] = useState<CustomerType>('MINI_MARKET');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email, role);
      if (role === 'ADMIN') {
        onNavigate('/admin');
      } else {
        onNavigate('/account');
      }
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white font-black text-xl flex items-center justify-center mx-auto">
            SMT
          </div>
          <h1 className="text-2xl font-black text-slate-900">Sign In to Your Account</h1>
          <p className="text-xs text-slate-500">Access your B2B wholesale pricing, past invoices, and order history.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Account Role *</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('CUSTOMER')}
                className={`py-2.5 rounded-xl text-xs font-bold border ${
                  role === 'CUSTOMER' ? 'bg-emerald-600 text-white border-emerald-600 shadow' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Customer / B2B Retailer
              </button>
              <button
                type="button"
                onClick={() => setRole('ADMIN')}
                className={`py-2.5 rounded-xl text-xs font-bold border ${
                  role === 'ADMIN' ? 'bg-blue-900 text-white border-blue-900 shadow' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Admin / Sales Portal
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="e.g. buyer@grocery.com or admin@smt.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
            />
          </div>

          {role === 'CUSTOMER' && (
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Business Customer Tier</label>
              <select
                value={customerType}
                onChange={e => setCustomerType(e.target.value as CustomerType)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-800"
              >
                <option value="MINI_MARKET">Mini Market / Grocery Store</option>
                <option value="SUPERMARKET">Supermarket</option>
                <option value="WHOLESALER">Wholesaler / Distributor</option>
                <option value="RESTAURANT">Restaurant / Cafe</option>
                <option value="RETAIL">Individual Retail Buyer</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-900 hover:bg-slate-900 text-white font-extrabold py-3.5 rounded-xl text-xs shadow-lg transition-all"
          >
            {role === 'ADMIN' ? 'Access Admin Panel' : 'Sign In as Business Customer'}
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-400">
          <p>Demo Preset Users available in context. Simply enter any valid email to sign in.</p>
        </div>

      </div>
    </div>
  );
};

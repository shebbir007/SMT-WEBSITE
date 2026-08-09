import React from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { settings } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* COLUMN 1: BRAND & INFO */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => onNavigate('/')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="h-12 flex items-center justify-start py-1">
                <img 
                  src="/smt_globe.svg" 
                  alt="SMT Logo Emblem" 
                  className="h-full object-contain filter drop-shadow-md group-hover:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                  SEA MILLENIUM TRADE (M) SDN BHD
                </h3>
                <p className="text-xs text-emerald-400 font-bold tracking-wider uppercase">
                  {settings.tagline}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Established in 2001, Sea Millenium Trade (M) Sdn Bhd is a premier Malaysian FMCG distributor, providing top-tier product sourcing, wholesale distribution, and retail supply solutions across Southeast Asia and global markets.
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{settings.phone} | WA: {settings.whatsapp}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{settings.businessHours}</span>
              </div>
            </div>
          </div>

          {/* COLUMN 2: COMPANY */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-emerald-500/40 pb-1.5 inline-block">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-emerald-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/career-partner')} className="hover:text-emerald-400 transition-colors">
                  Career Partner / Suppliers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/wholesale')} className="hover:text-emerald-400 transition-colors">
                  Wholesale & Business
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:text-emerald-400 transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/login')} className="hover:text-emerald-400 transition-colors">
                  Business Account Sign In
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: PRODUCTS */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-emerald-500/40 pb-1.5 inline-block">
              Products
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onNavigate('/products')} className="hover:text-emerald-400 transition-colors">
                  All Product Catalogue
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/categories')} className="hover:text-emerald-400 transition-colors">
                  FMCG Categories Index (24)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/brands')} className="hover:text-emerald-400 transition-colors">
                  Brands & Suppliers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/promotions')} className="hover:text-emerald-400 transition-colors">
                  Special Carton & FOC Deals
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: CUSTOMER SERVICE */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-emerald-500/40 pb-1.5 inline-block">
              Customer Service
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onNavigate('/faq')} className="hover:text-emerald-400 transition-colors">
                  Frequently Asked Questions (FAQ)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/account')} className="hover:text-emerald-400 transition-colors">
                  Order Tracking & History
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:text-emerald-400 transition-colors">
                  Logistics & Delivery Inquiries
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/admin')} className="hover:text-emerald-400 font-bold text-blue-400 transition-colors flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin & Sales Staff Portal
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Sea Millenium Trade (M) Sdn Bhd. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Distribution</span>
            <span className="hover:text-slate-400 cursor-pointer">Wholesale Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

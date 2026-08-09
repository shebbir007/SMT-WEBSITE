import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/common/ProductCard';
import { Product } from '../../types';
import { Building2, Globe, ShieldCheck, ArrowRight } from 'lucide-react';

interface BrandsProps {
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const Brands: React.FC<BrandsProps> = ({
  onNavigate,
  onSelectProduct,
  onQuickView
}) => {
  const { partnerBrands, brands, products } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      
      {/* HEADER HERO */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest">
          Supplier & Distribution Network
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Brands & Manufacturer Partners
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          Sea Millenium Trade (M) Sdn Bhd partners with premier global FMCG manufacturers to import, stock, and distribute authentic consumer goods across Malaysia and export markets.
        </p>
      </div>

      {/* FEATURED PARTNER BRANDS GRID */}
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
          <Building2 className="w-5 h-5 text-emerald-600" />
          Featured FMCG Partner Brands
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partnerBrands.map((partner) => {
            const brandProducts = products.filter(p => p.brandName.toLowerCase() === partner.name.toLowerCase());
            return (
              <div 
                key={partner.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-base shadow">
                      {partner.name.substring(0, 2).toUpperCase()}
                    </div>
                    {partner.country && (
                      <span className="text-[10px] font-extrabold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Globe className="w-3 h-3 text-emerald-600" /> {partner.country}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900">{partner.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {partner.description || 'Authentic manufacturer consumer products distributed directly by Sea Millenium Trade.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-400">{brandProducts.length} Items Available</span>
                  <button
                    onClick={() => onNavigate('/products')}
                    className="text-blue-900 hover:text-slate-900 flex items-center gap-1"
                  >
                    Explore Products <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ALL BRANDS LIST */}
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 space-y-6">
        <h2 className="text-lg font-extrabold text-slate-900">
          Complete FMCG Brand Distribution Catalogue
        </h2>
        <div className="flex flex-wrap gap-2">
          {brands.map(b => (
            <span 
              key={b.id}
              className="bg-white border border-slate-200 text-slate-800 text-xs font-bold px-4 py-2 rounded-xl shadow-sm"
            >
              {b.name}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
};

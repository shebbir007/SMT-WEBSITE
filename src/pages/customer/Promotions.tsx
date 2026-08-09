import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/common/ProductCard';
import { Product } from '../../types';
import { Gift, Sparkles, Tag, ArrowRight, ShieldCheck } from 'lucide-react';

interface PromotionsProps {
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const Promotions: React.FC<PromotionsProps> = ({
  onNavigate,
  onSelectProduct,
  onQuickView
}) => {
  const { promotions, products } = useApp();

  const promoProducts = products.filter(p => p.promotionalPrice || p.focRule);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-slate-950 text-white p-8 sm:p-12 rounded-3xl shadow-2xl space-y-4 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase border border-emerald-500/30">
          <Gift className="w-4 h-4 text-emerald-400" />
          Special FOC & Wholesale Carton Offers
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Current Wholesale Promotions & FOC Bonus Deals
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
          Take advantage of Sea Millenium Trade's volume promotions. Our system automatically inserts free bonus FOC cartons into eligible wholesale orders.
        </p>
      </div>

      {/* PROMOTION RULES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3 relative overflow-hidden"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Gift className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              {promo.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {promo.description}
            </p>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-emerald-700 font-bold">
              <span>Status: Active Promo</span>
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* PROMOTIONAL PRODUCTS CATALOGUE */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900">
            Products Qualifying for FOC & Special Discounts
          </h2>
          <button
            onClick={() => onNavigate('/products')}
            className="text-xs font-bold text-blue-900 hover:text-slate-900 flex items-center gap-1"
          >
            Explore All Products <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {promoProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>

    </div>
  );
};

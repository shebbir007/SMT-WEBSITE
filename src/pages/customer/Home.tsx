import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/common/ProductCard';
import { Logo } from '../../components/common/Logo';
import { Product } from '../../types';
import { 
  ShieldCheck, 
  Truck, 
  TrendingUp, 
  Headphones, 
  ArrowRight, 
  ChevronRight, 
  Sparkles, 
  Award, 
  Building2, 
  Users,
  CheckCircle2,
  Gift
} from 'lucide-react';

interface HomeProps {
  onNavigate: (path: string, param?: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({ 
  onNavigate, 
  onSelectProduct, 
  onQuickView 
}) => {
  const { categories, products, partnerBrands, settings } = useApp();

  const featuredProducts = products.filter(p => p.isFeatured || p.isBestSeller).slice(0, 8);

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HOMEPAGE HERO SECTION */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-16 lg:py-24">
        {/* Background Image / Ambient Overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="/assets/images/fmcg_distribution_hero_1786272408789.jpg" 
            alt="FMCG Distribution Warehouse" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-bold tracking-wider uppercase">
                <Award className="w-4 h-4 text-emerald-400" />
                Est. 2001 — 25+ Years of FMCG Excellence
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                {settings.tagline}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Quality FMCG products, reliable supply and professional distribution solutions for retailers, wholesalers, supermarkets, restaurants and business partners across Malaysia & international trading hubs.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => onNavigate('/products')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-emerald-600/30 transition-all flex items-center gap-2 text-sm"
                >
                  Explore Products <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('/wholesale')}
                  className="bg-white/10 hover:bg-white/20 text-white font-extrabold px-6 py-3.5 rounded-xl border border-white/20 transition-all flex items-center gap-2 text-sm"
                >
                  Become a Business Partner
                </button>
              </div>

              <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-center lg:justify-start gap-8 text-xs text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>24 FMCG Product Categories</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Wholesale & FOC Carton Pricing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Direct WhatsApp Ordering</span>
                </div>
              </div>
            </div>

            {/* HERO RIGHT FEATURE HIGHLIGHT CARD WITH OFFICIAL BRAND LOGO */}
            <div className="lg:col-span-5 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 shadow-2xl space-y-6">
              {/* Official Brand Logo Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl flex items-center justify-center">
                <Logo size="lg" imageSrc="/smt_hero_logo.webp" />
              </div>

              <div className="space-y-3 text-xs text-slate-200">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400 font-medium">Official Company:</span>
                  <span className="font-bold text-white text-right">SEA MILLENIUM TRADE (M) SDN BHD</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400 font-medium">Business Focus:</span>
                  <span className="font-bold text-emerald-400">Global FMCG Importer & Distributor</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400 font-medium">Established:</span>
                  <span className="font-bold text-white">Since 2001 (Shah Alam, Selangor)</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="font-bold text-white block">📦 Direct Carton Wholesale Supply</span>
                  <span>Supplying grocery shops, mini markets, and wholesalers with top brand beverages, snacks, and cosmetics.</span>
                </div>

                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="font-bold text-emerald-400 block">🎁 Bonus FOC Carton Deals</span>
                  <span>Automatic free cartons applied on bulk orders (e.g. Order 10 Cartons → Get 1 Carton Free).</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/promotions')}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <Gift className="w-4 h-4 text-emerald-300" />
                View Current FOC Promotions →
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 2. QUICK BUSINESS FEATURES (EXACTLY 4 CARDS AS PER PROMPT) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-500/50 hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">QUALITY PRODUCTS</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Competitive and reliable FMCG product supply across food, beverage, personal care, and commodities.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-500/50 hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center font-bold">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">RELIABLE DISTRIBUTION</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Professional product distribution and prompt order fulfillment across Malaysia and export partners.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-500/50 hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">WHOLESALE SOLUTIONS</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Business-friendly wholesale ordering, credit terms, and tiered volume pricing for retail partners.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-purple-500/50 hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Headphones className="w-6 h-6" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">CUSTOMER SUPPORT</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Reliable support for retailers, grocery store owners, and business customers via phone and WhatsApp.
            </p>
          </div>

        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES INDEX (MATCHING SUPPLIED INDEX REFERENCE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
              FMCG Catalogue Index
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Shop by Category
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Browse our complete range of 24 FMCG wholesale categories.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/categories')}
            className="text-xs font-bold text-blue-900 hover:text-slate-900 flex items-center gap-1 group"
          >
            View All 24 Categories <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* CATEGORY GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const itemCount = products.filter(p => p.categoryId === cat.id).length;
            return (
              <div
                key={cat.id}
                onClick={() => onNavigate('/products', cat.name)}
                className="group bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col items-center text-center space-y-2 relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 group-hover:bg-blue-50 text-blue-900 flex items-center justify-center transition-colors">
                  <Sparkles className="w-6 h-6 text-emerald-600 group-hover:scale-110 transition-transform" />
                </div>

                <h3 className="text-xs font-black text-slate-900 tracking-wide group-hover:text-blue-900 transition-colors uppercase">
                  {cat.name}
                </h3>

                <p className="text-[10px] text-slate-400 font-bold">
                  {itemCount > 0 ? `${itemCount} Products` : 'Available'}
                </p>

                <span className="text-[10px] font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 pt-1">
                  View Products →
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS CATALOGUE PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
              Top Demand Stock
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Featured Wholesale Products
            </h2>
          </div>

          <button
            onClick={() => onNavigate('/products')}
            className="text-xs font-bold text-blue-900 hover:text-slate-900 flex items-center gap-1 group"
          >
            Explore Complete Catalogue <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      {/* 5. SUPPLIER & PARTNER BRANDS SECTION (MATCHING CAREER PARTNER REFERENCE) */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
              Supplier & Distribution Network
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              OUR PARTNER BRANDS
            </h2>
            <p className="text-xs text-slate-500 mt-2">
              We work closely with premier international FMCG manufacturers and brands to distribute authentic consumer goods.
            </p>
          </div>

          {/* PARTNER BRAND LOGO GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {partnerBrands.map((partner) => (
              <div
                key={partner.id}
                onClick={() => onNavigate('/career-partner')}
                className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-emerald-500/50 shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center justify-center space-y-2 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm group-hover:bg-emerald-600 transition-colors">
                  {partner.name.substring(0, 2).toUpperCase()}
                </div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-900 line-clamp-1">
                  {partner.name}
                </h4>
                <p className="text-[10px] text-slate-400 line-clamp-1">
                  {partner.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => onNavigate('/career-partner')}
              className="text-xs font-bold text-blue-900 hover:text-slate-900 inline-flex items-center gap-1"
            >
              Learn More About Our Career Supplier Partnerships →
            </button>
          </div>
        </div>
      </section>

      {/* 6. WHOLESALE & BUSINESS CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-slate-950 text-white p-8 sm:p-12 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase border border-emerald-500/30">
              Retailers & Wholesalers Portal
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Grow Your Retail Business With Sea Millenium Trade
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Are you operating a grocery store, supermarket, restaurant or wholesale outlet? Register your business account today to unlock tiered wholesale prices, credit terms, and dedicated sales agent support.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={() => onNavigate('/wholesale')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3.5 rounded-xl text-xs shadow-lg transition-all"
            >
              Request Wholesale Pricing
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-xl text-xs border border-white/20 transition-all"
            >
              Contact Sales Team
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};

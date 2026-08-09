import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/common/ProductCard';
import { Product } from '../../types';
import { Search, Filter, SlidersHorizontal, RefreshCw, Grid, List, Check } from 'lucide-react';

interface ProductsProps {
  initialCategory?: string;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const Products: React.FC<ProductsProps> = ({ 
  initialCategory, 
  onSelectProduct, 
  onQuickView 
}) => {
  const { products, categories, brands, partnerBrands } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'ALL');
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [promotionsOnly, setPromotionsOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'FEATURED' | 'PRICE_LOW' | 'PRICE_HIGH' | 'BEST_SELLING' | 'DISCOUNT'>('FEATURED');
  const [viewMode, setViewMode] = useState<'GRID' | 'LIST'>('GRID');

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // Search
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(term);
        const matchesBrand = p.brandName.toLowerCase().includes(term);
        const matchesSku = p.sku.toLowerCase().includes(term);
        const matchesCategory = p.categoryName.toLowerCase().includes(term);
        if (!matchesName && !matchesBrand && !matchesSku && !matchesCategory) return false;
      }

      // Category
      if (selectedCategory !== 'ALL') {
        if (p.categoryName.toLowerCase() !== selectedCategory.toLowerCase() && p.categoryId !== selectedCategory) {
          return false;
        }
      }

      // Brand
      if (selectedBrand !== 'ALL') {
        if (p.brandName.toLowerCase() !== selectedBrand.toLowerCase() && p.brandId !== selectedBrand) {
          return false;
        }
      }

      // Stock
      if (inStockOnly && p.stockQty <= 0) return false;

      // Promotions
      if (promotionsOnly && !p.promotionalPrice && !p.focRule) return false;

      return true;
    }).sort((a, b) => {
      const priceA = a.promotionalPrice || a.wholesalePrice || a.cartonPrice;
      const priceB = b.promotionalPrice || b.wholesalePrice || b.cartonPrice;

      if (sortBy === 'PRICE_LOW') return priceA - priceB;
      if (sortBy === 'PRICE_HIGH') return priceB - priceA;
      if (sortBy === 'BEST_SELLING') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      if (sortBy === 'DISCOUNT') {
        const discA = a.promotionalPrice ? (a.cartonPrice - a.promotionalPrice) : 0;
        const discB = b.promotionalPrice ? (b.cartonPrice - b.promotionalPrice) : 0;
        return discB - discA;
      }
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, searchTerm, selectedCategory, selectedBrand, inStockOnly, promotionsOnly, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('ALL');
    setSelectedBrand('ALL');
    setInStockOnly(false);
    setPromotionsOnly(false);
    setSortBy('FEATURED');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            FMCG Wholesale Product Catalogue
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Showing {filteredProducts.length} products ready for retail & wholesale order distribution.
          </p>
        </div>

        {/* SEARCH & SORT BAR */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search product, SKU, brand..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="FEATURED">Sort: Featured</option>
            <option value="BEST_SELLING">Sort: Best Selling</option>
            <option value="PRICE_LOW">Price: Low to High</option>
            <option value="PRICE_HIGH">Price: High to Low</option>
            <option value="DISCOUNT">Sort: Highest Discount</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* LEFT SIDEBAR FILTERS */}
        <div className="space-y-6 bg-white p-5 rounded-2xl border border-slate-200 h-fit">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
              <span>Filters</span>
            </div>
            <button
              onClick={resetFilters}
              className="text-xs text-slate-500 hover:text-blue-900 font-bold flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* CATEGORY FILTER */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">
              Category ({categories.length})
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
            >
              <option value="ALL">All Categories (24)</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* BRAND FILTER */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">
              Brand / Manufacturer
            </label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
            >
              <option value="ALL">All Brands & Partners</option>
              {partnerBrands.map(pb => (
                <option key={pb.id} value={pb.name}>
                  {pb.name}
                </option>
              ))}
              {brands.map(b => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* CHECKBOX TOGGLES */}
          <div className="space-y-3 pt-2 border-t border-slate-100 text-xs font-bold text-slate-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded text-blue-900 border-slate-300 focus:ring-blue-500"
              />
              <span>In-Stock Items Only</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={promotionsOnly}
                onChange={(e) => setPromotionsOnly(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 border-slate-300 focus:ring-emerald-500"
              />
              <span className="text-emerald-700">Promotions & FOC Deals Only</span>
            </label>
          </div>

        </div>

        {/* RIGHT PRODUCTS GRID */}
        <div className="lg:col-span-3 space-y-6">
          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
              <p className="text-base font-extrabold text-slate-900">No products match your current filters</p>
              <p className="text-xs text-slate-500">Try adjusting your search term, clearing category filters, or resetting.</p>
              <button
                onClick={resetFilters}
                className="bg-blue-900 text-white text-xs font-bold px-4 py-2 rounded-xl"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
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

      </div>

    </div>
  );
};

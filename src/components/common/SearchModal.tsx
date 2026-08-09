import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { Search, X, Package, ArrowRight, Tag } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigateToCatalog: (searchTerm: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onNavigateToCatalog
}) => {
  const { products, categories, settings } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const matches = searchTerm.trim() === '' ? [] : products.filter(p => {
    const term = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(term) ||
      p.brandName.toLowerCase().includes(term) ||
      p.sku.toLowerCase().includes(term) ||
      (p.barcode && p.barcode.toLowerCase().includes(term)) ||
      p.categoryName.toLowerCase().includes(term)
    );
  }).slice(0, 6);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onNavigateToCatalog(searchTerm.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden animate-scale-up">
        
        {/* SEARCH INPUT BAR */}
        <form onSubmit={handleSearchSubmit} className="relative flex items-center border-b border-slate-200 p-4">
          <Search className="w-5 h-5 text-slate-400 absolute left-6" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search FMCG products by name, SKU, brand, barcode, or category..."
            className="w-full pl-10 pr-12 py-2 text-sm sm:text-base font-semibold text-slate-900 focus:outline-none placeholder:text-slate-400"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        {/* RESULTS AREA */}
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          {searchTerm.trim() === '' ? (
            <div className="py-6 space-y-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Popular Product Categories:</p>
              <div className="flex flex-wrap gap-2">
                {categories.slice(0, 8).map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      onNavigateToCatalog(cat.name);
                      onClose();
                    }}
                    className="bg-slate-100 hover:bg-blue-50 hover:text-blue-900 text-slate-700 text-xs font-bold px-3 py-2 rounded-xl transition-colors"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          ) : matches.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Matching FMCG Products ({matches.length}):</p>
              {matches.map(product => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 cursor-pointer transition-colors border border-transparent hover:border-slate-200"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 object-contain bg-slate-100 rounded-xl p-1 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-blue-900">
                      <span>{product.brandName}</span>
                      <span>•</span>
                      <span className="text-slate-500">{product.categoryName}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 truncate">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>SKU: {product.sku}</span>
                      <span>•</span>
                      <span>{product.piecesPerCarton} pcs/carton</span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-extrabold text-blue-900">
                      RM {(product.promotionalPrice || product.wholesalePrice || product.cartonPrice).toFixed(2)}
                    </span>
                    <span className="text-[10px] text-slate-400 block">/ carton</span>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleSearchSubmit}
                className="w-full text-center text-xs font-bold text-blue-900 hover:text-slate-900 pt-3 flex items-center justify-center gap-1.5"
              >
                View all results for "{searchTerm}" <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="py-12 text-center text-slate-500">
              <Package className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="font-bold text-slate-700 text-sm">No products found matching "{searchTerm}"</p>
              <p className="text-xs text-slate-400 mt-1">Try searching by category, brand name, or SKU code.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

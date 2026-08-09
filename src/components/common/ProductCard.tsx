import React from 'react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';
import { Eye, ShoppingBag, Heart, MessageSquare, Tag, Package, CheckCircle2, AlertCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onSelectProduct, 
  onQuickView 
}) => {
  const { addToCart, wishlist, toggleWishlist, settings } = useApp();

  const isWishlisted = wishlist.includes(product.id);
  const isLowStock = product.stockQty <= settings.lowStockThreshold && product.stockQty > 0;
  const isOutOfStock = product.stockQty <= 0;

  const currentPrice = product.promotionalPrice || product.wholesalePrice || product.cartonPrice;
  const hasDiscount = product.promotionalPrice && product.promotionalPrice < product.cartonPrice;
  const discountPercent = hasDiscount 
    ? Math.round(((product.cartonPrice - product.promotionalPrice!) / product.cartonPrice) * 100) 
    : 0;

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    const cleanNum = settings.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${settings.companyName},\n\nI would like to place an order for:\nProduct: ${product.name}\nSKU: ${product.sku}\nSize/Packing: ${product.size} (${product.piecesPerCarton} pcs/carton)\nCarton Price: ${settings.currency} ${currentPrice}\n\nPlease confirm availability and delivery terms.`
    );
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank');
  };

  return (
    <div 
      onClick={() => onSelectProduct(product)}
      className="group bg-white rounded-2xl border border-slate-200 hover:border-blue-400/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden cursor-pointer relative"
    >
      {/* BADGES TOP OVERLAY */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
        {hasDiscount && (
          <span className="bg-rose-600 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-md shadow-sm">
            {discountPercent}% OFF
          </span>
        )}
        {product.focRule && (
          <span className="bg-emerald-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-sm uppercase">
            FOC DEAL ({product.focRule.minCartons} + {product.focRule.freeCartons})
          </span>
        )}
        {product.isBestSeller && (
          <span className="bg-amber-500 text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-sm uppercase">
            BEST SELLER
          </span>
        )}
      </div>

      {/* WISHLIST HEART OVERLAY */}
      <button
        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow hover:bg-white flex items-center justify-center transition-colors text-slate-400 hover:text-rose-500"
        title="Save to Wishlist"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
      </button>

      {/* PRODUCT IMAGE CONTAINER */}
      <div className="relative aspect-4/3 bg-slate-50 overflow-hidden flex items-center justify-center p-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80';
          }}
        />

        {/* QUICK VIEW HOVER BUTTON */}
        <button
          onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
          className="absolute inset-x-4 bottom-3 bg-slate-900/90 text-white text-xs font-bold py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 shadow-lg backdrop-blur-sm"
        >
          <Eye className="w-4 h-4 text-emerald-400" />
          Quick View
        </button>
      </div>

      {/* PRODUCT CONTENT */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* BRAND & CATEGORY */}
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1">
            <span className="text-blue-900 font-bold uppercase tracking-wider">{product.brandName}</span>
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{product.categoryName}</span>
          </div>

          {/* PRODUCT NAME */}
          <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug group-hover:text-blue-900 transition-colors">
            {product.name}
          </h3>

          {/* SKU & CARTON PACKING */}
          <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-500 font-medium">
            <span className="flex items-center gap-1">
              <Tag className="w-3 h-3 text-slate-400" />
              SKU: {product.sku}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Package className="w-3 h-3 text-slate-400" />
              {product.piecesPerCarton} pcs/carton
            </span>
          </div>
        </div>

        {/* PRICE & STOCK & MOQ */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-extrabold text-blue-900">
                  RM {currentPrice.toFixed(2)}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">/ carton</span>
              </div>

              {hasDiscount && (
                <span className="text-xs text-slate-400 line-through">
                  RM {product.cartonPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="text-right">
              {isOutOfStock ? (
                <span className="text-[10px] font-extrabold text-rose-600 flex items-center gap-0.5">
                  <AlertCircle className="w-3 h-3" /> Out of Stock
                </span>
              ) : isLowStock ? (
                <span className="text-[10px] font-extrabold text-amber-600 flex items-center gap-0.5">
                  <AlertCircle className="w-3 h-3" /> Low Stock ({product.stockQty})
                </span>
              ) : (
                <span className="text-[10px] font-extrabold text-emerald-600 flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" /> In Stock ({product.stockQty})
                </span>
              )}
              <p className="text-[10px] text-slate-400">MOQ: {product.minOrderQty} carton(s)</p>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, product.minOrderQty, 'CARTON');
              }}
              disabled={isOutOfStock}
              className={`w-full py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                isOutOfStock
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-blue-900 hover:bg-slate-900 text-white shadow-sm hover:shadow'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
              Add Cart
            </button>

            <button
              onClick={handleWhatsAppOrder}
              className="w-full py-2 px-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-1 transition-colors shadow-sm"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';
import { X, Plus, Minus, ShoppingBag, MessageSquare, Tag, Package, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onNavigateToDetail: (productId: string) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onNavigateToDetail
}) => {
  const { addToCart, wishlist, toggleWishlist, settings } = useApp();
  const [quantity, setQuantity] = useState(product?.minOrderQty || 1);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const unitPrice = product.promotionalPrice || product.wholesalePrice || product.cartonPrice;
  
  // Calculate bonus FOC
  let focBonus = 0;
  if (product.focRule && quantity >= product.focRule.minCartons) {
    const multiplier = Math.floor(quantity / product.focRule.minCartons);
    focBonus = multiplier * product.focRule.freeCartons;
  }

  const handleWhatsAppOrder = () => {
    const cleanNum = settings.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${settings.companyName},\n\nI would like to order:\nProduct: ${product.name}\nSKU: ${product.sku}\nQuantity: ${quantity} carton(s) (${focBonus > 0 ? `+ ${focBonus} FOC bonus` : ''})\nTotal Estimated: RM ${(quantity * unitPrice).toFixed(2)}\n\nPlease confirm availability & delivery.`
    );
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-2xl w-full overflow-hidden relative animate-scale-up my-8">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* LEFT IMAGE CONTAINER */}
          <div className="bg-slate-50 p-6 flex flex-col items-center justify-center relative">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full max-h-72 object-contain"
              referrerPolicy="no-referrer"
            />
            {product.focRule && (
              <div className="mt-4 bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1.5 rounded-xl border border-emerald-200 text-center">
                🎁 Bulk Offer: Order {product.focRule.minCartons} cartons → Get {product.focRule.freeCartons} carton FOC
              </div>
            )}
          </div>

          {/* RIGHT PRODUCT INFO */}
          <div className="p-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
                <span className="text-blue-900 font-bold uppercase tracking-wider">{product.brandName}</span>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="flex items-center gap-1 text-slate-500 hover:text-rose-500"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                  <span className="text-[11px]">{isWishlisted ? 'Saved' : 'Wishlist'}</span>
                </button>
              </div>

              <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
                {product.name}
              </h2>

              <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-2 mt-3 p-3 bg-slate-50 rounded-xl text-xs text-slate-600">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">SKU</span>
                  <span className="font-bold text-slate-900">{product.sku}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Carton Spec</span>
                  <span className="font-bold text-slate-900">{product.piecesPerCarton} pcs/carton</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Size / Pack</span>
                  <span className="font-bold text-slate-900">{product.size || 'Standard'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Availability</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {product.stockQty} Cartons
                  </span>
                </div>
              </div>
            </div>

            {/* PRICING & QUANTITY */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-2xl font-black text-blue-900">
                    RM {(quantity * unitPrice).toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-500 block">
                    (RM {unitPrice.toFixed(2)} / carton)
                  </span>
                </div>

                {focBonus > 0 && (
                  <div className="bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg animate-pulse">
                    + {focBonus} Carton FOC Free!
                  </div>
                )}
              </div>

              {/* QUANTITY ADJUSTER */}
              <div className="flex items-center justify-between bg-slate-100 p-1.5 rounded-2xl">
                <span className="text-xs font-bold text-slate-700 pl-3">Order Cartons:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(product.minOrderQty, quantity - 1))}
                    className="w-8 h-8 rounded-xl bg-white shadow text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-extrabold text-slate-900 text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-xl bg-white shadow text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* BUTTONS */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    addToCart(product, quantity, 'CARTON');
                    onClose();
                  }}
                  className="w-full bg-blue-900 hover:bg-slate-900 text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 shadow"
                >
                  <ShoppingBag className="w-4 h-4 text-emerald-400" />
                  Add to Cart
                </button>

                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 shadow"
                >
                  <MessageSquare className="w-4 h-4" />
                  Order WhatsApp
                </button>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onNavigateToDetail(product.id);
                }}
                className="w-full text-center text-xs text-blue-900 hover:underline font-bold pt-1"
              >
                View Full Product Specifications & Details →
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

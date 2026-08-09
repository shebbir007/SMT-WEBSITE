import React, { useState } from 'react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/common/ProductCard';
import { 
  ShoppingBag, 
  MessageSquare, 
  Heart, 
  CheckCircle2, 
  Tag, 
  Package, 
  Truck, 
  ShieldCheck, 
  ChevronRight, 
  Plus, 
  Minus,
  Sparkles,
  Gift
} from 'lucide-react';

interface ProductDetailProps {
  productId: string;
  onNavigate: (path: string, param?: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onNavigateToCheckout: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  productId,
  onNavigate,
  onSelectProduct,
  onQuickView,
  onNavigateToCheckout
}) => {
  const { products, addToCart, wishlist, toggleWishlist, settings } = useApp();

  const product = products.find(p => p.id === productId) || products[0];
  const [quantity, setQuantity] = useState(product?.minOrderQty || 1);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const currentPrice = product.promotionalPrice || product.wholesalePrice || product.cartonPrice;
  const hasDiscount = product.promotionalPrice && product.promotionalPrice < product.cartonPrice;

  // FOC bonus calculation
  let focBonus = 0;
  if (product.focRule && quantity >= product.focRule.minCartons) {
    const multiplier = Math.floor(quantity / product.focRule.minCartons);
    focBonus = multiplier * product.focRule.freeCartons;
  }

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.categoryId === product.categoryId || p.brandId === product.brandId))
    .slice(0, 4);

  const handleWhatsAppOrder = () => {
    const cleanNum = settings.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${settings.companyName},\n\nI would like to place an order for:\nProduct: ${product.name}\nSKU: ${product.sku}\nQuantity: ${quantity} carton(s) (${product.piecesPerCarton} pcs/carton)\nUnit Price: RM ${currentPrice.toFixed(2)}\nEstimated Total: RM ${(quantity * currentPrice).toFixed(2)}${focBonus > 0 ? `\nFOC Bonus: +${focBonus} Carton Free` : ''}\n\nPlease advise shipping and payment details.`
    );
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, 'CARTON');
    onNavigateToCheckout();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      
      {/* BREADCRUMBS */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <span className="hover:text-slate-900 cursor-pointer" onClick={() => onNavigate('/')}>Home</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="hover:text-slate-900 cursor-pointer" onClick={() => onNavigate('/products')}>Products</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="hover:text-slate-900 cursor-pointer" onClick={() => onNavigate('/products', product.categoryName)}>{product.categoryName}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* PRODUCT TOP SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
        
        {/* LEFT GALLERY IMAGE */}
        <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-8 flex items-center justify-center relative border border-slate-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="max-h-96 w-full object-contain"
            referrerPolicy="no-referrer"
          />

          {hasDiscount && (
            <span className="absolute top-4 left-4 bg-rose-600 text-white font-black text-xs px-3 py-1 rounded-lg shadow">
              PROMO SPECIAL
            </span>
          )}

          <button
            onClick={() => toggleWishlist(product.id)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* RIGHT SPECIFICATIONS & PRICING */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
              <span className="text-blue-900 uppercase tracking-widest">{product.brandName}</span>
              <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-md">
                In Stock ({product.stockQty} Cartons)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2 font-medium">
              <span className="flex items-center gap-1">
                <Tag className="w-4 h-4 text-slate-400" />
                SKU: <strong className="text-slate-800">{product.sku}</strong>
              </span>
              {product.barcode && (
                <span>Barcode: <strong className="text-slate-800">{product.barcode}</strong></span>
              )}
              <span className="flex items-center gap-1">
                <Package className="w-4 h-4 text-slate-400" />
                Carton Pack: <strong className="text-slate-800">{product.piecesPerCarton} pcs/carton</strong>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-4 pt-4 border-t border-slate-100">
              {product.description}
            </p>

            {/* FOC BONUS RULE BANNER */}
            {product.focRule && (
              <div className="mt-4 bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl flex items-center gap-3 text-emerald-900 text-xs font-bold">
                <Gift className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="block text-emerald-700">SPECIAL WHOLESALE FOC PROMOTION</span>
                  Order {product.focRule.minCartons} cartons or more → Get {product.focRule.freeCartons} full carton FOC (Free Of Charge)
                </div>
              </div>
            )}

            {/* PRICING TIERS BOX */}
            <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Wholesale Carton</span>
                <span className="text-xl font-black text-blue-900">RM {currentPrice.toFixed(2)}</span>
                <span className="text-[10px] text-slate-500 block">/ carton</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Estimated Unit Price</span>
                <span className="text-base font-extrabold text-slate-800">
                  RM {(currentPrice / product.piecesPerCarton).toFixed(2)}
                </span>
                <span className="text-[10px] text-slate-500 block">/ piece</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Retail Recommended</span>
                <span className="text-base font-bold text-slate-500 line-through">
                  RM {product.retailPrice.toFixed(2)}
                </span>
                <span className="text-[10px] text-emerald-600 block font-bold">High Profit Margin</span>
              </div>
            </div>
          </div>

          {/* QUANTITY & ACTION BUTTONS */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-700">Order Quantity (Cartons):</span>
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setQuantity(Math.max(product.minOrderQty, quantity - 1))}
                  className="w-8 h-8 rounded-lg bg-white shadow text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-black text-slate-900 text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-white shadow text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => addToCart(product, quantity, 'CARTON')}
                className="bg-blue-900 hover:bg-slate-900 text-white font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
              >
                <ShoppingBag className="w-4 h-4 text-emerald-400" /> Add To Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="bg-slate-900 hover:bg-black text-white font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
              >
                Buy Now
              </button>

              <button
                onClick={handleWhatsAppOrder}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp Order
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-6">
          <h2 className="text-xl font-extrabold text-slate-900">
            Related FMCG Wholesale Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onSelectProduct={onSelectProduct}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

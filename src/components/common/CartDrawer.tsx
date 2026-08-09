import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, MessageSquare, Tag, Package } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateToCheckout
}) => {
  const { cart, updateCartQuantity, removeFromCart, settings } = useApp();

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const totalFoc = cart.reduce((sum, item) => sum + item.focQuantity, 0);
  const deliveryFee = subtotal >= 500 ? 0 : settings.defaultDeliveryFee;
  const grandTotal = subtotal + deliveryFee;

  const handleWhatsAppCheckout = () => {
    const cleanNum = settings.whatsapp.replace(/[^0-9]/g, '');
    let itemsText = cart.map(i => `- ${i.product.name} (SKU: ${i.product.sku}): ${i.quantity} ${i.unitType.toLowerCase()}s @ RM ${i.price.toFixed(2)} = RM ${i.subtotal.toFixed(2)}${i.focQuantity > 0 ? ` (+${i.focQuantity} FOC)` : ''}`).join('\n');
    
    const msg = encodeURIComponent(
      `Hello ${settings.companyName},\n\nI would like to place an order:\n\n${itemsText}\n\nSubtotal: RM ${subtotal.toFixed(2)}\nFOC Bonus: ${totalFoc} Cartons Free\nEstimated Total: RM ${grandTotal.toFixed(2)}\n\nPlease assist with order confirmation and delivery.`
    );
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-slide-left">
        
        {/* HEADER */}
        <div className="p-4 sm:p-6 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-extrabold tracking-wide">Your Order Cart ({cart.length})</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CART ITEMS LIST */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="py-20 text-center text-slate-400">
              <ShoppingBag className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p className="font-bold text-slate-700 text-sm">Your cart is empty</p>
              <p className="text-xs text-slate-400 mt-1">Explore our FMCG product catalogue and add items.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div 
                key={item.productId}
                className="bg-slate-50 rounded-2xl p-3 border border-slate-200 flex gap-3 relative"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-contain bg-white rounded-xl p-1 shrink-0 border border-slate-100"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0 pr-6">
                  <span className="text-[10px] font-bold text-blue-900 uppercase">{item.product.brandName}</span>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                    {item.product.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium">
                    RM {item.price.toFixed(2)} / {item.unitType.toLowerCase()}
                  </p>

                  {item.focQuantity > 0 && (
                    <span className="inline-block mt-1 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded">
                      + {item.focQuantity} Carton FOC Free!
                    </span>
                  )}

                  {/* QUANTITY CONTROLS */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-0.5">
                      <button
                        onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                        className="w-6 h-6 rounded flex items-center justify-center text-slate-600 hover:bg-slate-100"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-extrabold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                        className="w-6 h-6 rounded flex items-center justify-center text-slate-600 hover:bg-slate-100"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-black text-blue-900">
                      RM {item.subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* REMOVE BUTTON */}
                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="absolute top-3 right-3 text-slate-400 hover:text-rose-500"
                  title="Remove Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* FOOTER TOTALS & CHECKOUT */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-bold text-slate-900">RM {subtotal.toFixed(2)}</span>
              </div>
              
              {totalFoc > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Total FOC Bonus:</span>
                  <span>+{totalFoc} Cartons Free</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery Fee:</span>
                <span className="font-bold">
                  {deliveryFee === 0 ? 'FREE (Klang Valley)' : `RM ${deliveryFee.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Estimated Total:</span>
                <span className="text-blue-900 text-base">RM {grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => {
                  onClose();
                  onNavigateToCheckout();
                }}
                className="w-full bg-blue-900 hover:bg-slate-900 text-white py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow"
              >
                Checkout <ArrowRight className="w-4 h-4 text-emerald-400" />
              </button>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp Order
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

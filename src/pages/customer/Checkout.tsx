import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PaymentMethod } from '../../types';
import { ShoppingBag, ArrowRight, MessageSquare, CheckCircle2, ShieldCheck, MapPin, Phone, Mail, Building2 } from 'lucide-react';

interface CheckoutProps {
  onNavigate: (path: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onNavigate }) => {
  const { cart, createOrder, settings, currentUser } = useApp();

  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [businessName, setBusinessName] = useState(currentUser?.businessName || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [whatsapp, setWhatsapp] = useState(currentUser?.whatsapp || currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('Shah Alam');
  const [state, setState] = useState('Selangor');
  const [postcode, setPostcode] = useState('40000');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('BANK_TRANSFER');
  const [notes, setNotes] = useState('');
  const [placedOrder, setPlacedOrder] = useState<any>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const totalFoc = cart.reduce((sum, item) => sum + item.focQuantity, 0);
  const deliveryFee = subtotal >= 500 ? 0 : settings.defaultDeliveryFee;
  const grandTotal = subtotal + deliveryFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const order = createOrder({
      customerName,
      businessName,
      phone,
      whatsapp,
      email,
      shippingAddress,
      city,
      state,
      postcode,
      paymentMethod,
      notes
    });

    setPlacedOrder(order);
  };

  const handleWhatsAppOrderSend = () => {
    if (!placedOrder) return;
    const cleanNum = settings.whatsapp.replace(/[^0-9]/g, '');
    let itemsText = placedOrder.items.map((i: any) => `- ${i.productName}: ${i.quantity} ${i.unitType.toLowerCase()}s = RM ${i.subtotal.toFixed(2)}${i.focQuantity > 0 ? ` (+${i.focQuantity} FOC)` : ''}`).join('\n');
    
    const msg = encodeURIComponent(
      `Hello ${settings.companyName},\n\nI just submitted Order #${placedOrder.orderNumber} on website:\n\nCustomer: ${placedOrder.customerName} (${placedOrder.businessName || 'Business'})\nPhone: ${placedOrder.phone}\nAddress: ${placedOrder.shippingAddress}, ${placedOrder.city}, ${placedOrder.state}\n\nOrder Items:\n${itemsText}\n\nGrand Total: RM ${placedOrder.grandTotal.toFixed(2)}\nPayment Method: ${placedOrder.paymentMethod}\n\nPlease confirm order processing.`
    );
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank');
  };

  if (placedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 space-y-6 text-center">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h1 className="text-2xl font-black text-slate-900">Order Placed Successfully!</h1>
          <p className="text-xs text-slate-500">Order Ref Number: <strong className="text-blue-900">#{placedOrder.orderNumber}</strong></p>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-left space-y-2">
            <p><strong>Customer Name:</strong> {placedOrder.customerName}</p>
            <p><strong>Grand Total:</strong> RM {placedOrder.grandTotal.toFixed(2)}</p>
            <p><strong>FOC Items:</strong> {placedOrder.focItemsCount} Cartons Bonus</p>
            <p><strong>Delivery Address:</strong> {placedOrder.shippingAddress}, {placedOrder.city}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleWhatsAppOrderSend}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
            >
              <MessageSquare className="w-4 h-4" /> Send Order via WhatsApp
            </button>

            <button
              onClick={() => onNavigate('/account')}
              className="bg-blue-900 hover:bg-slate-900 text-white font-extrabold py-3 rounded-xl text-xs"
            >
              View Order in Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
        <h2 className="text-xl font-black text-slate-900">Your Cart is Empty</h2>
        <button
          onClick={() => onNavigate('/products')}
          className="bg-blue-900 text-white font-bold px-6 py-2.5 rounded-xl text-xs"
        >
          Browse FMCG Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Order Checkout & Delivery</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* CHECKOUT FORM */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <form onSubmit={handleSubmitOrder} className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">1. Delivery Information</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Customer Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Business Name (Optional)</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={e => setBusinessName(e.target.value)}
                  placeholder="e.g. SpeedMart Mini Market"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Shipping Address *</label>
              <textarea
                required
                rows={2}
                value={shippingAddress}
                onChange={e => setShippingAddress(e.target.value)}
                placeholder="Street address, building, shop premise..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">State</label>
                <input
                  type="text"
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Postcode</label>
                <input
                  type="text"
                  value={postcode}
                  onChange={e => setPostcode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                />
              </div>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2 pt-4">2. Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('BANK_TRANSFER')}
                className={`p-3 rounded-xl text-xs font-bold border text-left ${
                  paymentMethod === 'BANK_TRANSFER' ? 'bg-blue-50 border-blue-900 text-blue-900' : 'bg-slate-50 border-slate-200'
                }`}
              >
                Direct Bank Transfer / IBG
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('CASH_ON_DELIVERY')}
                className={`p-3 rounded-xl text-xs font-bold border text-left ${
                  paymentMethod === 'CASH_ON_DELIVERY' ? 'bg-blue-50 border-blue-900 text-blue-900' : 'bg-slate-50 border-slate-200'
                }`}
              >
                Cash On Delivery (COD)
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-900 hover:bg-slate-900 text-white font-black py-4 rounded-xl text-xs uppercase tracking-wider shadow-lg pt-4"
            >
              Confirm Order & Request Invoice
            </button>
          </form>
        </div>

        {/* ORDER SUMMARY */}
        <div className="lg:col-span-5 bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 h-fit">
          <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-3">Order Summary</h3>

          <div className="space-y-3 max-h-80 overflow-y-auto">
            {cart.map(item => (
              <div key={item.productId} className="flex justify-between text-xs border-b border-slate-200 pb-2">
                <div>
                  <p className="font-bold text-slate-900">{item.product.name}</p>
                  <p className="text-[10px] text-slate-500">{item.quantity} {item.unitType.toLowerCase()}s @ RM {item.price.toFixed(2)}{item.focQuantity > 0 ? ` (+${item.focQuantity} FOC)` : ''}</p>
                </div>
                <span className="font-bold text-slate-900">RM {item.subtotal.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-200">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-bold text-slate-900">RM {subtotal.toFixed(2)}</span>
            </div>
            {totalFoc > 0 && (
              <div className="flex justify-between text-emerald-700 font-bold">
                <span>FOC Cartons Bonus:</span>
                <span>+{totalFoc} Cartons Free</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Fee:</span>
              <span>{deliveryFee === 0 ? 'FREE' : `RM ${deliveryFee.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-base font-black text-blue-900 pt-2 border-t border-slate-200">
              <span>Grand Total:</span>
              <span>RM {grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

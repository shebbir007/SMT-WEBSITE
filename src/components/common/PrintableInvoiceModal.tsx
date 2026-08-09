import React from 'react';
import { Order } from '../../types';
import { useApp } from '../../context/AppContext';
import { Printer, X, Download, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface PrintableInvoiceModalProps {
  order: Order | null;
  onClose: () => void;
}

export const PrintableInvoiceModal: React.FC<PrintableInvoiceModalProps> = ({ order, onClose }) => {
  const { settings } = useApp();

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full p-6 sm:p-8 relative my-8 text-slate-800 print:shadow-none print:border-none print:m-0 print:p-0">
        
        {/* NON-PRINT ACTION BAR */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200 print:hidden">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="text-sm font-bold text-slate-900">Official FMCG Commercial Invoice</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="bg-blue-900 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow"
            >
              <Printer className="w-4 h-4 text-emerald-400" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE INVOICE CONTENT AREA */}
        <div id="printable-invoice" className="space-y-6">
          
          {/* INVOICE HEADER */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-slate-900 p-1 flex items-center justify-center shrink-0">
                <img 
                  src={settings.logoUrl} 
                  alt="SMT Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h1 className="text-lg font-black text-slate-900 tracking-tight leading-none">
                  {settings.companyName}
                </h1>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider mt-1">
                  {settings.tagline}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {settings.address}
                </p>
                <p className="text-[11px] text-slate-500">
                  Tel: {settings.phone} | WA: {settings.whatsapp} | Email: {settings.email}
                </p>
              </div>
            </div>

            <div className="text-right sm:text-right shrink-0">
              <span className="text-xs font-black uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-md border border-blue-100 inline-block">
                INVOICE
              </span>
              <h2 className="text-base font-extrabold text-slate-900 mt-2">
                {order.orderNumber}
              </h2>
              <p className="text-xs text-slate-500">
                Date: {new Date(order.createdAt).toLocaleDateString()}
              </p>
              <div className="mt-2">
                <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase ${
                  order.paymentStatus === 'PAID' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  Status: {order.paymentStatus}
                </span>
              </div>
            </div>
          </div>

          {/* CUSTOMER & BILLING INFORMATION */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl text-xs">
            <div>
              <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] text-slate-500 mb-2">
                Billed To (Customer):
              </h3>
              <p className="font-extrabold text-sm text-slate-900">{order.customerName}</p>
              {order.businessName && (
                <p className="font-bold text-blue-900">{order.businessName}</p>
              )}
              <p className="text-slate-600 mt-1">{order.shippingAddress}</p>
              <p className="text-slate-600">{order.city}, {order.state} {order.postcode}</p>
              <p className="text-slate-600 font-semibold mt-1">Phone/WA: {order.phone}</p>
            </div>

            <div className="sm:text-right space-y-1">
              <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] text-slate-500 mb-2">
                Order & Shipping Details:
              </h3>
              <p><span className="text-slate-500">Order ID:</span> <span className="font-bold">{order.id}</span></p>
              <p><span className="text-slate-500">Payment Method:</span> <span className="font-bold">{order.paymentMethod.replace(/_/g, ' ')}</span></p>
              <p><span className="text-slate-500">Fulfillment Status:</span> <span className="font-bold text-emerald-600">{order.orderStatus.replace(/_/g, ' ')}</span></p>
              {order.notes && <p className="text-slate-500 italic mt-2">Notes: {order.notes}</p>}
            </div>
          </div>

          {/* ITEMIZED PRODUCTS TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white font-bold uppercase tracking-wider">
                  <th className="p-3 rounded-tl-lg">Item / Description</th>
                  <th className="p-3">SKU</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-right">Unit Price</th>
                  <th className="p-3 text-center">FOC Bonus</th>
                  <th className="p-3 text-right rounded-tr-lg">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">
                      {item.productName}
                    </td>
                    <td className="p-3 font-mono text-slate-500">{item.sku}</td>
                    <td className="p-3 text-center font-bold">{item.quantity} {item.unitType.toLowerCase()}s</td>
                    <td className="p-3 text-right font-medium">RM {item.unitPrice.toFixed(2)}</td>
                    <td className="p-3 text-center font-bold text-emerald-600">
                      {item.focQuantity > 0 ? `+ ${item.focQuantity} Carton FOC` : '-'}
                    </td>
                    <td className="p-3 text-right font-extrabold text-slate-900">
                      RM {item.subtotal.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FINANCIAL SUMMARY TOTALS */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pt-4 border-t border-slate-200">
            <div className="text-xs text-slate-500 space-y-1 max-w-sm">
              <p className="font-bold text-slate-900">Payment & Bank Transfer Details:</p>
              <p>Bank: Maybank Berhad (Islamic)</p>
              <p>Account Name: Sea Millenium Trade (M) Sdn Bhd</p>
              <p>Account No: 5128 3349 9001</p>
              <p className="text-[11px] text-slate-400 mt-2">
                Please attach payment proof or WhatsApp us at {settings.whatsapp} referencing invoice number {order.orderNumber}.
              </p>
            </div>

            <div className="w-full sm:w-64 space-y-2 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal:</span>
                <span className="font-bold">RM {order.subtotal.toFixed(2)}</span>
              </div>

              {order.discount > 0 && (
                <div className="flex justify-between text-rose-600">
                  <span>Discount:</span>
                  <span className="font-bold">- RM {order.discount.toFixed(2)}</span>
                </div>
              )}

              {order.focItemsCount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>FOC Bonus Items:</span>
                  <span>{order.focItemsCount} Cartons Free</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Delivery Fee:</span>
                <span className="font-bold">
                  {order.deliveryFee === 0 ? 'FREE' : `RM ${order.deliveryFee.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Grand Total:</span>
                <span className="text-blue-900">RM {order.grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* FOOTER THANK YOU MESSAGE */}
          <div className="text-center pt-6 border-t border-slate-200 text-xs text-slate-500">
            <p className="font-bold text-slate-700">
              Thank you for doing business with Sea Millenium Trade (M) Sdn Bhd.
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              "Your Global FMCG Partner Since 2001"
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

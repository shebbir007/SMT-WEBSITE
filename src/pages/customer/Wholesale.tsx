import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CustomerType } from '../../types';
import { Building2, Phone, Mail, MessageSquare, Send, CheckCircle2, ShieldCheck, Truck, Package } from 'lucide-react';

export const Wholesale: React.FC = () => {
  const { submitWholesaleRequest, settings } = useApp();

  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState<CustomerType>('MINI_MARKET');
  const [address, setAddress] = useState('');
  const [productsRequired, setProductsRequired] = useState('');
  const [estimatedQuantity, setEstimatedQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitWholesaleRequest({
      businessName,
      contactPerson,
      phone,
      whatsapp: whatsapp || phone,
      email,
      businessType,
      address,
      productsRequired,
      estimatedQuantity,
      message
    });
    setSubmitted(true);
  };

  const handleDirectWhatsAppInquiry = () => {
    const cleanNum = settings.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${settings.companyName} Wholesale Sales Team,\n\nI am contacting from:\nBusiness Name: ${businessName || 'Business Customer'}\nContact Person: ${contactPerson}\nPhone: ${phone}\nBusiness Type: ${businessType}\n\nInquiry Details:\nProducts Required: ${productsRequired}\nEstimated Volume: ${estimatedQuantity}\n\nPlease share wholesale price list and credit term guidelines.`
    );
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      
      {/* HEADER HERO */}
      <div className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl shadow-2xl space-y-4 text-center max-w-4xl mx-auto relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase border border-emerald-500/30">
          <Building2 className="w-4 h-4 text-emerald-400" />
          Wholesale & B2B Supply Portal
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Partner With Sea Millenium Trade
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
          Get direct wholesale carton pricing, bulk discount structures, FOC bonus deals, and dedicated logistics support for grocery stores, mini markets, supermarkets, restaurants, and distributors.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT WHOLESALE BENEFIT HIGHLIGHTS */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-3">
              Why Partner With SMT Wholesale?
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-bold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900">Direct Importer & Distributor Pricing</h4>
                  <p className="text-slate-500 mt-0.5">Eliminate middleman margins with direct manufacturer carton wholesale rates.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 font-bold">
                  <Package className="w-5 h-5 text-blue-900" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900">Automatic FOC Free Cartons</h4>
                  <p className="text-slate-500 mt-0.5">Tiered volume bonuses automatically applied to eligible beverage and food orders.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 font-bold">
                  <Truck className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900">Reliable Klang Valley & Nationwide Delivery</h4>
                  <p className="text-slate-500 mt-0.5">Prompt order dispatch using our dedicated truck fleet and trusted freight partners.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0 font-bold">
                  <ShieldCheck className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900">25+ Years FMCG Reputation</h4>
                  <p className="text-slate-500 mt-0.5">Trusted by hundreds of Malaysian retailers and international trade buyers since 2001.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Direct Contact:</span>
              <p className="text-xs font-bold text-slate-800">Phone: {settings.phone}</p>
              <p className="text-xs font-bold text-emerald-700">WhatsApp: {settings.whatsapp}</p>
              <p className="text-xs font-bold text-slate-800">Email: {settings.email}</p>
            </div>
          </div>
        </div>

        {/* RIGHT WHOLESALE INQUIRY FORM */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">Inquiry Submitted Successfully!</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you for reaching out to Sea Millenium Trade. Our dedicated sales representative will review your request and contact you within 24 business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-blue-900 text-white font-bold px-6 py-2.5 rounded-xl text-xs"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Request Wholesale Account & Quotation
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Business Name *</label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={e => setBusinessName(e.target.value)}
                    placeholder="e.g. SpeedMart Mini Market"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={contactPerson}
                    onChange={e => setContactPerson(e.target.value)}
                    placeholder="e.g. Mr. Tan Kian Seng"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="e.g. 012-3456789"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">WhatsApp Number</label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={e => setWhatsapp(e.target.value)}
                    placeholder="e.g. 012-3456789"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Business Type *</label>
                  <select
                    value={businessType}
                    onChange={e => setBusinessType(e.target.value as CustomerType)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-800 focus:outline-none"
                  >
                    <option value="MINI_MARKET">Mini Market / Grocery</option>
                    <option value="SUPERMARKET">Supermarket</option>
                    <option value="WHOLESALER">Wholesaler / Distributor</option>
                    <option value="RESTAURANT">Restaurant / Cafe</option>
                    <option value="BUSINESS">Corporate / Institutional</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="e.g. procurement@speedmart.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Business Address *</label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="Premise address for delivery quote..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Products Required *</label>
                  <input
                    type="text"
                    required
                    value={productsRequired}
                    onChange={e => setProductsRequired(e.target.value)}
                    placeholder="e.g. Energy drinks, cooking oil, canned milk"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Estimated Monthly Volume *</label>
                  <input
                    type="text"
                    required
                    value={estimatedQuantity}
                    onChange={e => setEstimatedQuantity(e.target.value)}
                    placeholder="e.g. 50 Cartons / 2 Pallets"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Additional Notes or Request</label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Special instructions or questions..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="bg-blue-900 hover:bg-slate-900 text-white font-extrabold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
                >
                  <Send className="w-4 h-4 text-emerald-400" /> Submit B2B Form
                </button>

                <button
                  type="button"
                  onClick={handleDirectWhatsAppInquiry}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
                >
                  <MessageSquare className="w-4 h-4" /> Instant WhatsApp Quote
                </button>
              </div>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};

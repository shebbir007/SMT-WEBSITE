import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Briefcase, Building2, Send, CheckCircle2, ShieldCheck, FileText, Globe } from 'lucide-react';

export const CareerPartner: React.FC = () => {
  const { settings, showToast } = useApp();

  const [applicantType, setApplicantType] = useState<'CAREER' | 'MANUFACTURER_SUPPLIER'>('CAREER');
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [positionOrProduct, setPositionOrProduct] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Application received for ${applicantType === 'CAREER' ? 'Job Position' : 'Brand Distribution Representation'}.`);
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      
      {/* HEADER HERO */}
      <div className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl shadow-2xl space-y-4 text-center max-w-4xl mx-auto relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase border border-emerald-500/30">
          <Briefcase className="w-4 h-4 text-emerald-400" />
          Careers & Brand Partnerships
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Join Us or Distribute Your FMCG Brand With SMT
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
          We welcome ambitious sales executives, logistics professionals, and global FMCG manufacturers looking to expand brand footprint across Malaysia and international retail networks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT INFORMATION */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-3">
              Partnership Opportunities
            </h3>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 space-y-1.5">
                <h4 className="font-extrabold text-emerald-900 text-sm flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-emerald-600" /> FMCG Brand Manufacturers
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Are you a manufacturer or brand owner looking for exclusive distribution representation in Malaysia? SMT provides warehouse staging, marketing, and channel sales.
                </p>
              </div>

              <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-100 space-y-1.5">
                <h4 className="font-extrabold text-blue-900 text-sm flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" /> Career Growth at SMT
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Join our dynamic sales, logistics, accounting, or warehouse operations team in Shah Alam, Selangor. Competitive remuneration & performance incentives.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-xs space-y-1 text-slate-500">
              <p><strong>HR & Supplier Inquiries:</strong> {settings.email}</p>
              <p><strong>Phone:</strong> {settings.phone}</p>
            </div>
          </div>
        </div>

        {/* RIGHT APPLICATION FORM */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">Application Submitted!</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you for applying. Our HR and Brand Partnership team will evaluate your submission and contact you shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-blue-900 text-white font-bold px-6 py-2.5 rounded-xl text-xs"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Career / Supplier Application Form
              </h2>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">I am applying as: *</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setApplicantType('CAREER')}
                    className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                      applicantType === 'CAREER'
                        ? 'bg-blue-900 text-white border-blue-900 shadow'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Job Applicant (Career)
                  </button>

                  <button
                    type="button"
                    onClick={() => setApplicantType('MANUFACTURER_SUPPLIER')}
                    className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                      applicantType === 'MANUFACTURER_SUPPLIER'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    FMCG Brand / Manufacturer
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your name..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {applicantType === 'CAREER' ? 'Current Company / School' : 'Company / Brand Name *'}
                  </label>
                  <input
                    type="text"
                    required={applicantType === 'MANUFACTURER_SUPPLIER'}
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    placeholder="Company or organization..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="012-3456789"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  {applicantType === 'CAREER' ? 'Desired Position / Role *' : 'Products / Brands Offered *'}
                </label>
                <input
                  type="text"
                  required
                  value={positionOrProduct}
                  onChange={e => setPositionOrProduct(e.target.value)}
                  placeholder={applicantType === 'CAREER' ? 'e.g. B2B Sales Executive / Warehouse Manager' : 'e.g. Energy Drinks / Confectionery / Canned Foods'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Cover Note / Details *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Tell us about your background, proposal, or experience..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-900 hover:bg-slate-900 text-white font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
              >
                <Send className="w-4 h-4 text-emerald-400" /> Submit Application
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};

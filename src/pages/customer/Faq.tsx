import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageSquare } from 'lucide-react';

export const Faq: React.FC = () => {
  const { faqs, settings } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFaqs = faqs.filter(f => 
    f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      {/* HEADER HERO */}
      <div className="text-center space-y-3">
        <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest">
          Help & Support Center
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
          Find answers regarding FMCG wholesale ordering, minimum carton quantities, FOC promotional bonuses, delivery schedules, and credit terms.
        </p>
      </div>

      {/* SEARCH FAQ */}
      <div className="relative max-w-xl mx-auto">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search questions by keyword..."
          className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-xs sm:text-sm font-semibold shadow-sm focus:outline-none focus:border-blue-600"
        />
      </div>

      {/* FAQ LIST */}
      <div className="space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 text-slate-400 space-y-2">
            <HelpCircle className="w-10 h-10 mx-auto text-slate-300" />
            <p className="font-bold text-slate-700 text-sm">No matching questions found</p>
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-3">
                    <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                      {faq.category}
                    </span>
                    {faq.question}
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-blue-900 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* NEED MORE HELP CALLOUT */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl text-center space-y-4">
        <h3 className="text-xl font-extrabold">Still have questions?</h3>
        <p className="text-xs text-slate-300">
          Our sales team is available Mon - Sat from 8:30 AM to 6:00 PM to assist you.
        </p>
        <button
          onClick={() => {
            const cleanNum = settings.whatsapp.replace(/[^0-9]/g, '');
            window.open(`https://wa.me/${cleanNum}?text=Hello%20SMT%20Support%2C%20I%20have%20a%20question`, '_blank');
          }}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs inline-flex items-center gap-2 shadow"
        >
          <MessageSquare className="w-4 h-4" /> Chat With Us on WhatsApp
        </button>
      </div>

    </div>
  );
};

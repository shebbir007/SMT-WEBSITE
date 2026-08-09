import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Award, Building2, Users, MapPin, Truck, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutProps {
  onNavigate: (path: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const { settings } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      
      {/* HEADER HERO */}
      <div className="relative bg-slate-900 text-white rounded-3xl p-8 sm:p-16 overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3.5 py-1.5 rounded-full border border-emerald-500/30">
            <Award className="w-4 h-4 text-emerald-400" /> EST. 2001 — OVER 25 YEARS OF EXCELLENCE
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Sea Millenium Trade (M) Sdn Bhd
          </h1>

          <p className="text-slate-300 text-xs sm:text-base leading-relaxed">
            Leading Malaysian FMCG importer, manufacturer representative, and nationwide distributor specializing in high-demand beverages, packaged foods, personal care, and grocery trade commodities.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('/products')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 transition-all shadow"
            >
              Browse FMCG Catalogue <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl text-xs border border-white/20 transition-all"
            >
              Contact Our Office
            </button>
          </div>
        </div>
      </div>

      {/* MILESTONES & CORE VALUES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-extrabold text-xl">
            25+
          </div>
          <h3 className="text-lg font-black text-slate-900">Years of Market Experience</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Incorporated in 2001, built on long-standing relationships with retail chains, supermarket brands, and global trading partners.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-900 flex items-center justify-center font-extrabold text-xl">
            24+
          </div>
          <h3 className="text-lg font-black text-slate-900">Product Categories</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Diverse portfolio spanning beverages, functional energy drinks, snacks, cooking essentials, hygiene products, and cosmetics.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-extrabold text-xl">
            100%
          </div>
          <h3 className="text-lg font-black text-slate-900">Authentic & Quality Assured</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Direct manufacturer sourcing ensures total product integrity, long shelf life, and full compliance with local regulatory standards.
          </p>
        </div>
      </div>

      {/* COMPANY STORY & MISSION */}
      <div className="bg-slate-50 p-8 sm:p-12 rounded-3xl border border-slate-200 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
            Corporate Profile
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Our Mission & Commitment
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Sea Millenium Trade (M) Sdn Bhd operates from Shah Alam, Selangor, serving as a key logistical nexus for consumer goods across Peninsular & East Malaysia as well as international trade corridors.
          </p>
          <div className="space-y-2 text-xs font-medium text-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Reliable inventory staging and climate-controlled warehousing</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Tailored B2B credit terms and wholesale volume incentives</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Dedicated sales representatives for mini markets and grocery stores</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-sm text-xs">
          <h3 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-2">
            Headquarters & Distribution Centre
          </h3>
          <p className="text-slate-600">
            <strong>Address:</strong> {settings.address}
          </p>
          <p className="text-slate-600">
            <strong>Operating Hours:</strong> {settings.businessHours}
          </p>
          <p className="text-slate-600">
            <strong>Phone:</strong> {settings.phone}
          </p>
          <p className="text-slate-600">
            <strong>WhatsApp Orders:</strong> {settings.whatsapp}
          </p>
          <p className="text-slate-600">
            <strong>Email:</strong> {settings.email}
          </p>
        </div>
      </div>

    </div>
  );
};

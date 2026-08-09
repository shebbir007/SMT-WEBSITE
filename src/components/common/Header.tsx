import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User as UserIcon, 
  Menu, 
  X, 
  PhoneCall, 
  ShieldCheck, 
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  currentPath, 
  onNavigate, 
  onOpenCart, 
  onOpenSearch 
}) => {
  const { 
    settings, 
    cart, 
    wishlist, 
    currentUser, 
    activeRole, 
    switchRole, 
    logout 
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Categories', path: '/categories' },
    { label: 'Brands', path: '/brands' },
    { label: 'Promotions', path: '/promotions' },
    { label: 'Wholesale', path: '/wholesale' },
    { label: 'About Us', path: '/about' },
    { label: 'Career Partner', path: '/career-partner' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-slate-100">
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">EST. 2001</span>
            <span className="truncate">{settings.announcementBarText}</span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a 
              href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>Wholesale WhatsApp: {settings.whatsapp}</span>
            </a>

            {/* Quick Demo Mode Switcher Bar */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold px-1 py-0.5 bg-emerald-950/60 rounded-full border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Supabase Connected
              </span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase ml-1">View As:</span>
              <button 
                onClick={() => switchRole('CUSTOMER')}
                className={`text-[10px] px-2 py-0.5 rounded-full font-semibold transition-all ${
                  activeRole === 'CUSTOMER' ? 'bg-emerald-500 text-white shadow' : 'text-slate-300 hover:text-white'
                }`}
              >
                Customer
              </button>
              <button 
                onClick={() => switchRole('ADMIN')}
                className={`text-[10px] px-2 py-0.5 rounded-full font-semibold transition-all ${
                  activeRole === 'ADMIN' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white'
                }`}
              >
                Admin Panel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER NAVIGATION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* BRAND LOGO AREA */}
          <div 
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            {/* Logo Image */}
            <div className="relative w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center p-1 overflow-hidden shadow-md group-hover:scale-105 transition-transform">
              <img 
                src={settings.logoUrl} 
                alt="Sea Millenium Trade SMT Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback logo graphics if image URL fails
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-600/30 to-blue-600/20 pointer-events-none" />
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-slate-900 tracking-tight leading-none group-hover:text-blue-900 transition-colors">
                SEA MILLENIUM TRADE
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-bold text-emerald-600 tracking-wider">SMT</span>
                <span className="text-[11px] text-slate-500 font-medium tracking-wide uppercase truncate max-w-[220px]">
                  {settings.tagline}
                </span>
              </div>
            </div>
          </div>

          {/* CENTER DESKTOP NAVIGATION LINKS */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive 
                      ? 'bg-blue-50 text-blue-900 border-b-2 border-blue-600' 
                      : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* RIGHT ACTION BUTTONS */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-2 rounded-xl text-sm font-medium transition-colors"
              title="Search products..."
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span className="hidden sm:inline text-xs text-slate-500 font-normal">Search...</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => handleNavClick('/account?tab=wishlist')}
              className="relative p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Drawer Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 bg-blue-900 hover:bg-slate-900 text-white px-3.5 py-2 rounded-xl text-sm font-bold shadow-sm hover:shadow transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile / Admin Link */}
            <div className="relative">
              {activeRole === 'ADMIN' || activeRole === 'SALES_STAFF' ? (
                <button
                  onClick={() => handleNavClick('/admin')}
                  className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl text-xs font-bold shadow transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span className="hidden sm:inline">Admin Panel</span>
                </button>
              ) : currentUser ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors border border-slate-200"
                  >
                    <div className="w-7 h-7 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-xs">
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 text-xs">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="font-bold text-slate-900">{currentUser.name}</p>
                        <p className="text-slate-500 truncate">{currentUser.email}</p>
                      </div>
                      <button
                        onClick={() => handleNavClick('/account')}
                        className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium"
                      >
                        My Account & Orders
                      </button>
                      <button
                        onClick={() => handleNavClick('/admin')}
                        className="w-full text-left px-4 py-2 hover:bg-slate-50 text-blue-900 font-bold"
                      >
                        Admin Dashboard
                      </button>
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 hover:bg-rose-50 text-rose-600 font-medium"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => handleNavClick('/login')}
                  className="flex items-center gap-1.5 border border-slate-300 hover:border-slate-400 text-slate-700 px-3 py-2 rounded-xl text-xs font-bold transition-colors"
                >
                  <UserIcon className="w-4 h-4 text-slate-500" />
                  <span className="hidden sm:inline">Login</span>
                </button>
              )}
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => handleNavClick(link.path)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                currentPath === link.path ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Switch View Mode:</span>
            <div className="flex gap-2">
              <button
                onClick={() => { switchRole('CUSTOMER'); setMobileMenuOpen(false); }}
                className={`text-xs px-3 py-1 rounded-lg font-bold ${activeRole === 'CUSTOMER' ? 'bg-emerald-600 text-white' : 'bg-slate-100'}`}
              >
                Customer
              </button>
              <button
                onClick={() => { switchRole('ADMIN'); setMobileMenuOpen(false); handleNavClick('/admin'); }}
                className={`text-xs px-3 py-1 rounded-lg font-bold ${activeRole === 'ADMIN' ? 'bg-blue-900 text-white' : 'bg-slate-100'}`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

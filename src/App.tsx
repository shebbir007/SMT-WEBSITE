import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Product } from './types';

// Common Components
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { SearchModal } from './components/common/SearchModal';
import { ProductQuickViewModal } from './components/common/ProductQuickViewModal';
import { Toast } from './components/common/Toast';
import { WhatsAppFloatButton } from './components/common/WhatsAppFloatButton';

// Pages
import { Home } from './pages/customer/Home';
import { Products } from './pages/customer/Products';
import { ProductDetail } from './pages/customer/ProductDetail';
import { Categories } from './pages/customer/Categories';
import { Promotions } from './pages/customer/Promotions';
import { Brands } from './pages/customer/Brands';
import { Wholesale } from './pages/customer/Wholesale';
import { About } from './pages/customer/About';
import { CareerPartner } from './pages/customer/CareerPartner';
import { Contact } from './pages/customer/Contact';
import { Faq } from './pages/customer/Faq';
import { Login } from './pages/customer/Login';
import { Account } from './pages/customer/Account';
import { Checkout } from './pages/customer/Checkout';
import { AdminDashboard } from './pages/admin/AdminDashboard';

const MainApp: React.FC = () => {
  const { activeRole } = useApp();

  // Navigation state
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [navParam, setNavParam] = useState<string | undefined>(undefined);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Modal states
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const handleNavigate = (path: string, param?: string) => {
    setCurrentPath(path);
    setNavParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    handleNavigate(`/product/${product.id}`);
  };

  const renderContent = () => {
    if (activeRole === 'ADMIN' && currentPath.startsWith('/admin')) {
      return <AdminDashboard />;
    }

    if (currentPath === '/admin') {
      return <AdminDashboard />;
    }

    if (currentPath.startsWith('/product/') || (currentPath === '/product' && selectedProductId)) {
      const prodId = selectedProductId || currentPath.replace('/product/', '');
      return (
        <ProductDetail
          productId={prodId}
          onNavigate={handleNavigate}
          onSelectProduct={handleSelectProduct}
          onQuickView={setQuickViewProduct}
          onNavigateToCheckout={() => handleNavigate('/checkout')}
        />
      );
    }

    switch (currentPath) {
      case '/':
        return (
          <Home
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onQuickView={setQuickViewProduct}
          />
        );
      case '/products':
        return (
          <Products
            initialCategory={navParam}
            onSelectProduct={handleSelectProduct}
            onQuickView={setQuickViewProduct}
          />
        );
      case '/categories':
        return (
          <Categories
            onSelectCategory={(catName) => handleNavigate('/products', catName)}
          />
        );
      case '/promotions':
        return (
          <Promotions
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onQuickView={setQuickViewProduct}
          />
        );
      case '/brands':
        return (
          <Brands
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onQuickView={setQuickViewProduct}
          />
        );
      case '/wholesale':
        return <Wholesale />;
      case '/about':
        return <About onNavigate={handleNavigate} />;
      case '/career-partner':
        return <CareerPartner />;
      case '/contact':
        return <Contact />;
      case '/faq':
        return <Faq />;
      case '/login':
        return <Login onNavigate={handleNavigate} />;
      case '/account':
        return (
          <Account
            initialTab={navParam}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onQuickView={setQuickViewProduct}
          />
        );
      case '/checkout':
        return <Checkout onNavigate={handleNavigate} />;
      default:
        return (
          <Home
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onQuickView={setQuickViewProduct}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      <Toast />

      <Header
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {renderContent()}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onNavigateToCheckout={() => handleNavigate('/checkout')}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onNavigateToCatalog={(term) => handleNavigate('/products', term)}
      />

      {quickViewProduct && (
        <ProductQuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onNavigateToDetail={(p) => {
            setQuickViewProduct(null);
            handleSelectProduct(p);
          }}
        />
      )}

      <WhatsAppFloatButton />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

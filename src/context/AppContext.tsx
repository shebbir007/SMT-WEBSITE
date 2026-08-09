import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  UserRole, 
  CustomerType, 
  Product, 
  Category, 
  PartnerBrand, 
  Brand, 
  CartItem, 
  Order, 
  OrderStatus, 
  PromotionRule, 
  WholesaleRequest, 
  WebsiteSettings, 
  FaqItem 
} from '../types';

import { 
  initialSettings, 
  initialCategories, 
  initialPartnerBrands, 
  initialBrands, 
  initialProducts, 
  initialPromotions, 
  initialOrders, 
  initialWholesaleRequests, 
  initialFaqs,
  sampleUsers 
} from '../data/initialData';

import { 
  loadAllDataFromSupabase, 
  pushAllDataToSupabase, 
  saveSingleOrderToSupabase, 
  saveSingleWholesaleRequestToSupabase 
} from '../services/supabaseService';
import { checkSupabaseConnection, SUPABASE_PROJECT_ID } from '../lib/supabase';

interface AppContextType {
  currentUser: User | null;
  activeRole: UserRole;
  settings: WebsiteSettings;
  categories: Category[];
  partnerBrands: PartnerBrand[];
  brands: Brand[];
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  promotions: PromotionRule[];
  wholesaleRequests: WholesaleRequest[];
  faqs: FaqItem[];
  toastMessage: string | null;
  supabaseConnected: boolean;
  isSyncingSupabase: boolean;
  lastSupabaseSync: string | null;
  
  // Actions
  showToast: (msg: string) => void;
  clearToast: () => void;
  login: (email: string, role?: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  setCustomerType: (type: CustomerType) => void;
  syncDataToSupabase: () => Promise<void>;
  
  // Cart
  addToCart: (product: Product, quantity?: number, unitType?: 'CARTON' | 'PIECE') => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  // Wishlist
  toggleWishlist: (productId: string) => void;
  
  // Orders
  createOrder: (orderData: Partial<Order>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  
  // Wholesale Requests
  submitWholesaleRequest: (req: Omit<WholesaleRequest, 'id' | 'createdAt' | 'status'>) => void;
  updateWholesaleRequestStatus: (id: string, status: WholesaleRequest['status']) => void;
  
  // Admin Data Management
  addProduct: (product: Omit<Product, 'id' | 'availableStock'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  adjustStock: (productId: string, changeQty: number, reason: string) => void;
  
  addCategory: (cat: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  
  addPartnerBrand: (partner: Omit<PartnerBrand, 'id'>) => void;
  updatePartnerBrand: (id: string, updates: Partial<PartnerBrand>) => void;
  deletePartnerBrand: (id: string) => void;
  
  addPromotion: (promo: Omit<PromotionRule, 'id'>) => void;
  updatePromotion: (id: string, updates: Partial<PromotionRule>) => void;
  
  updateSettings: (newSettings: Partial<WebsiteSettings>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states or localStorage
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('smt_user');
    return saved ? JSON.parse(saved) : sampleUsers[0]; // Default logged in as admin for rich showcase
  });

  const [activeRole, setActiveRole] = useState<UserRole>(() => currentUser?.role || 'ADMIN');
  
  const [settings, setSettings] = useState<WebsiteSettings>(() => {
    const saved = localStorage.getItem('smt_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('smt_categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  const [partnerBrands, setPartnerBrands] = useState<PartnerBrand[]>(() => {
    const saved = localStorage.getItem('smt_partner_brands');
    return saved ? JSON.parse(saved) : initialPartnerBrands;
  });

  const [brands, setBrands] = useState<Brand[]>(() => {
    const saved = localStorage.getItem('smt_brands');
    return saved ? JSON.parse(saved) : initialBrands;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('smt_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('smt_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('smt_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('smt_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [promotions, setPromotions] = useState<PromotionRule[]>(() => {
    const saved = localStorage.getItem('smt_promotions');
    return saved ? JSON.parse(saved) : initialPromotions;
  });

  const [wholesaleRequests, setWholesaleRequests] = useState<WholesaleRequest[]>(() => {
    const saved = localStorage.getItem('smt_wholesale_requests');
    return saved ? JSON.parse(saved) : initialWholesaleRequests;
  });

  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaqs);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Supabase State
  const [supabaseConnected, setSupabaseConnected] = useState<boolean>(true);
  const [isSyncingSupabase, setIsSyncingSupabase] = useState<boolean>(false);
  const [lastSupabaseSync, setLastSupabaseSync] = useState<string | null>(null);

  // Load from Supabase on Initial Launch
  useEffect(() => {
    let isMounted = true;
    async function initSupabase() {
      const conn = await checkSupabaseConnection();
      if (isMounted) setSupabaseConnected(conn.connected);

      if (conn.connected) {
        const remoteData = await loadAllDataFromSupabase();
        if (isMounted) {
          if (remoteData.products && remoteData.products.length > 0) setProducts(remoteData.products);
          if (remoteData.categories && remoteData.categories.length > 0) setCategories(remoteData.categories);
          if (remoteData.partnerBrands && remoteData.partnerBrands.length > 0) setPartnerBrands(remoteData.partnerBrands);
          if (remoteData.orders && remoteData.orders.length > 0) setOrders(remoteData.orders);
          if (remoteData.wholesaleRequests && remoteData.wholesaleRequests.length > 0) setWholesaleRequests(remoteData.wholesaleRequests);
          if (remoteData.settings) setSettings(remoteData.settings);
          setLastSupabaseSync(new Date().toLocaleTimeString());
        }
      }
    }
    initSupabase();
    return () => { isMounted = false; };
  }, []);

  // Sync to localStorage
  useEffect(() => { localStorage.setItem('smt_settings', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('smt_categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('smt_partner_brands', JSON.stringify(partnerBrands)); }, [partnerBrands]);
  useEffect(() => { localStorage.setItem('smt_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('smt_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('smt_wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('smt_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('smt_promotions', JSON.stringify(promotions)); }, [promotions]);
  useEffect(() => { localStorage.setItem('smt_wholesale_requests', JSON.stringify(wholesaleRequests)); }, [wholesaleRequests]);
  useEffect(() => { localStorage.setItem('smt_user', JSON.stringify(currentUser)); }, [currentUser]);

  // Sync All Data to Supabase
  const syncDataToSupabase = async () => {
    setIsSyncingSupabase(true);
    const res = await pushAllDataToSupabase({
      products,
      categories,
      partnerBrands,
      orders,
      wholesaleRequests,
      settings
    });
    setIsSyncingSupabase(false);

    if (res.success || res.syncedItems > 0) {
      setLastSupabaseSync(new Date().toLocaleTimeString());
      showToast(`Data synced successfully to Supabase project "${SUPABASE_PROJECT_ID}"!`);
    } else {
      showToast(`Supabase sync warning: ${res.errors[0] || 'Check table schema'}`);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const clearToast = () => setToastMessage(null);

  const login = (email: string, role: UserRole = 'CUSTOMER') => {
    const found = sampleUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      setActiveRole(found.role);
      showToast(`Welcome back, ${found.name}! (${found.role} Mode)`);
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0],
        email,
        role: role,
        customerType: 'RETAIL',
        createdAt: new Date().toISOString()
      };
      setCurrentUser(newUser);
      setActiveRole(role);
      showToast(`Account created & logged in!`);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveRole('CUSTOMER');
    showToast('Logged out successfully.');
  };

  const switchRole = (role: UserRole) => {
    setActiveRole(role);
    if (currentUser) {
      setCurrentUser({ ...currentUser, role });
    }
    showToast(`Switched view to ${role} interface.`);
  };

  const setCustomerType = (type: CustomerType) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, customerType: type });
      showToast(`Customer tier updated to ${type}`);
    }
  };

  // Cart Logic with Auto FOC calculation
  const calculateFocBonus = (product: Product, quantity: number): number => {
    if (product.focRule && quantity >= product.focRule.minCartons) {
      const multiplier = Math.floor(quantity / product.focRule.minCartons);
      return multiplier * product.focRule.freeCartons;
    }
    return 0;
  };

  const addToCart = (product: Product, quantity: number = 1, unitType: 'CARTON' | 'PIECE' = 'CARTON') => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.productId === product.id && item.unitType === unitType);
      const unitPrice = unitType === 'CARTON' 
        ? (product.promotionalPrice || product.wholesalePrice || product.cartonPrice) 
        : (product.retailPrice / product.piecesPerCarton);

      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        const foc = calculateFocBonus(product, newQty);
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          focQuantity: foc,
          subtotal: newQty * unitPrice
        };
        return updated;
      } else {
        const foc = calculateFocBonus(product, quantity);
        return [
          ...prev,
          {
            productId: product.id,
            product,
            quantity,
            unitType,
            price: unitPrice,
            focQuantity: foc,
            subtotal: quantity * unitPrice
          }
        ];
      }
    });
    showToast(`Added ${quantity} ${unitType.toLowerCase()}(s) of "${product.name}" to cart.`);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const foc = calculateFocBonus(item.product, quantity);
        return {
          ...item,
          quantity,
          focQuantity: foc,
          subtotal: quantity * item.price
        };
      }
      return item;
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
    showToast('Item removed from cart.');
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast('Removed from Wishlist');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to Wishlist');
        return [...prev, productId];
      }
    });
  };

  const createOrder = (orderData: Partial<Order>): Order => {
    const orderNum = `${settings.invoicePrefix}${new Date().getFullYear()}-${String(orders.length + 1).padStart(3, '0')}`;
    
    const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
    const totalFoc = cart.reduce((sum, item) => sum + item.focQuantity, 0);
    const delivery = subtotal >= 500 ? 0 : settings.defaultDeliveryFee;
    const grandTotal = subtotal + delivery;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      customerId: currentUser?.id,
      customerName: orderData.customerName || currentUser?.name || 'Valued Customer',
      businessName: orderData.businessName || currentUser?.businessName || '',
      phone: orderData.phone || currentUser?.phone || '',
      whatsapp: orderData.whatsapp || orderData.phone || '',
      email: orderData.email || currentUser?.email || '',
      shippingAddress: orderData.shippingAddress || '',
      city: orderData.city || 'Shah Alam',
      state: orderData.state || 'Selangor',
      postcode: orderData.postcode || '40000',
      items: cart.map(i => ({
        productId: i.productId,
        productName: i.product.name,
        sku: i.product.sku,
        quantity: i.quantity,
        unitType: i.unitType,
        unitPrice: i.price,
        focQuantity: i.focQuantity,
        subtotal: i.subtotal
      })),
      subtotal,
      discount: orderData.discount || 0,
      focItemsCount: totalFoc,
      deliveryFee: delivery,
      grandTotal,
      paymentMethod: orderData.paymentMethod || 'BANK_TRANSFER',
      paymentStatus: 'UNPAID',
      orderStatus: 'ORDER_RECEIVED',
      notes: orderData.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    saveSingleOrderToSupabase(newOrder);
    showToast(`Order #${orderNum} placed successfully!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, orderStatus: status, updatedAt: new Date().toISOString() } : o));
    showToast(`Order status updated to ${status.replace(/_/g, ' ')}`);
  };

  const submitWholesaleRequest = (req: Omit<WholesaleRequest, 'id' | 'createdAt' | 'status'>) => {
    const newReq: WholesaleRequest = {
      ...req,
      id: `ws-${Date.now()}`,
      status: 'NEW',
      createdAt: new Date().toISOString()
    };
    setWholesaleRequests(prev => [newReq, ...prev]);
    saveSingleWholesaleRequestToSupabase(newReq);
    showToast('Wholesale request submitted! Our sales team will contact you shortly.');
  };

  const updateWholesaleRequestStatus = (id: string, status: WholesaleRequest['status']) => {
    setWholesaleRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    showToast(`Wholesale inquiry marked as ${status}`);
  };

  const addProduct = (p: Omit<Product, 'id' | 'availableStock'>) => {
    const newProduct: Product = {
      ...p,
      id: `p-${Date.now()}`,
      availableStock: p.stockQty - (p.reservedStock || 0)
    };
    setProducts(prev => [newProduct, ...prev]);
    showToast(`Product "${p.name}" added successfully.`);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        const updated = { ...p, ...updates };
        updated.availableStock = (updated.stockQty || 0) - (updated.reservedStock || 0);
        return updated;
      }
      return p;
    }));
    showToast('Product updated.');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Product deleted.');
  };

  const adjustStock = (productId: string, changeQty: number, reason: string) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const newStock = Math.max(0, p.stockQty + changeQty);
        return {
          ...p,
          stockQty: newStock,
          availableStock: Math.max(0, newStock - p.reservedStock)
        };
      }
      return p;
    }));
    showToast(`Adjusted inventory stock by ${changeQty > 0 ? '+' : ''}${changeQty} (${reason}).`);
  };

  const addCategory = (cat: Omit<Category, 'id'>) => {
    const newCat: Category = {
      ...cat,
      id: `cat-${Date.now()}`
    };
    setCategories(prev => [...prev, newCat]);
    showToast(`Category "${cat.name}" added.`);
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    showToast('Category updated.');
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('Category deleted.');
  };

  const addPartnerBrand = (partner: Omit<PartnerBrand, 'id'>) => {
    const newPartner: PartnerBrand = {
      ...partner,
      id: `pb-${Date.now()}`
    };
    setPartnerBrands(prev => [...prev, newPartner]);
    showToast(`Partner Brand "${partner.name}" added.`);
  };

  const updatePartnerBrand = (id: string, updates: Partial<PartnerBrand>) => {
    setPartnerBrands(prev => prev.map(pb => pb.id === id ? { ...pb, ...updates } : pb));
    showToast('Partner brand updated.');
  };

  const deletePartnerBrand = (id: string) => {
    setPartnerBrands(prev => prev.filter(pb => pb.id !== id));
    showToast('Partner brand deleted.');
  };

  const addPromotion = (promo: Omit<PromotionRule, 'id'>) => {
    const newPromo: PromotionRule = {
      ...promo,
      id: `promo-${Date.now()}`
    };
    setPromotions(prev => [...prev, newPromo]);
    showToast(`Promotion "${promo.title}" created.`);
  };

  const updatePromotion = (id: string, updates: Partial<PromotionRule>) => {
    setPromotions(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    showToast('Promotion rule updated.');
  };

  const updateSettings = (newSettings: Partial<WebsiteSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    showToast('Website settings updated.');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activeRole,
        settings,
        categories,
        partnerBrands,
        brands,
        products,
        cart,
        wishlist,
        orders,
        promotions,
        wholesaleRequests,
        faqs,
        toastMessage,
        supabaseConnected,
        isSyncingSupabase,
        lastSupabaseSync,

        showToast,
        clearToast,
        login,
        logout,
        switchRole,
        setCustomerType,
        syncDataToSupabase,

        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,

        toggleWishlist,

        createOrder,
        updateOrderStatus,

        submitWholesaleRequest,
        updateWholesaleRequestStatus,

        addProduct,
        updateProduct,
        deleteProduct,
        adjustStock,

        addCategory,
        updateCategory,
        deleteCategory,

        addPartnerBrand,
        updatePartnerBrand,
        deletePartnerBrand,

        addPromotion,
        updatePromotion,

        updateSettings
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

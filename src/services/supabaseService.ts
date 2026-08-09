import { getSupabase, SUPABASE_PROJECT_ID } from '../lib/supabase';
import { Product, Category, PartnerBrand, Order, WholesaleRequest, WebsiteSettings } from '../types';

export interface SupabaseSyncStatus {
  connected: boolean;
  lastSyncedAt: string | null;
  errorMessage: string | null;
  tablesStatus: {
    products: boolean;
    orders: boolean;
    categories: boolean;
    partnerBrands: boolean;
    wholesaleRequests: boolean;
    settings: boolean;
  };
}

// SQL Schema script for user's Supabase project (peccugdaoatnlbzfixln)
export const SUPABASE_SQL_SCHEMA = `-- SEA MILLENIUM TRADE (SMT) FMCG SUPABASE DATABASE SCHEMA
-- Run this script in your Supabase SQL Editor: https://supabase.com/dashboard/project/${SUPABASE_PROJECT_ID}/sql

-- 1. Create Profiles / Customers Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  whatsapp TEXT,
  company_name TEXT,
  customer_type TEXT DEFAULT 'RETAIL', -- 'RETAIL', 'WHOLESALE_BUYER', 'DISTRIBUTOR'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Brands Table
CREATE TABLE IF NOT EXISTS public.brands (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT DEFAULT 'Malaysia',
  logo TEXT,
  description TEXT,
  display_order INTEGER DEFAULT 1,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Also create alias partner_brands table for backwards compatibility
CREATE TABLE IF NOT EXISTS public.partner_brands (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT DEFAULT 'Malaysia',
  logo TEXT,
  description TEXT,
  display_order INTEGER DEFAULT 1,
  is_featured BOOLEAN DEFAULT false
);

-- 3. Create Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  display_order INTEGER DEFAULT 1,
  is_featured BOOLEAN DEFAULT false,
  description TEXT,
  icon_name TEXT,
  image TEXT
);

-- 4. Create Products Table with FK references
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT NOT NULL,
  brand_id TEXT REFERENCES public.brands(id) ON DELETE SET NULL,
  brand_name TEXT,
  category_id TEXT REFERENCES public.categories(id) ON DELETE SET NULL,
  category_name TEXT,
  description TEXT,
  image TEXT,
  unit TEXT DEFAULT 'pack',
  pieces_per_carton INTEGER DEFAULT 24,
  carton_price NUMERIC(10,2) DEFAULT 0.00,
  wholesale_price NUMERIC(10,2) DEFAULT 0.00,
  retail_price NUMERIC(10,2) DEFAULT 0.00,
  min_order_qty INTEGER DEFAULT 1,
  stock_qty INTEGER DEFAULT 100,
  reserved_stock INTEGER DEFAULT 0,
  status TEXT DEFAULT 'ACTIVE',
  is_featured BOOLEAN DEFAULT false,
  is_bestseller BOOLEAN DEFAULT false,
  is_new_arrival BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Create Cart Table
CREATE TABLE IF NOT EXISTS public.cart (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT,
  product_id TEXT REFERENCES public.products(id) ON DELETE CASCADE,
  unit_type TEXT DEFAULT 'CARTON', -- 'CARTON' or 'PIECE'
  quantity INTEGER DEFAULT 1,
  unit_price NUMERIC(10,2) DEFAULT 0.00,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Create Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  order_number TEXT NOT NULL,
  customer_id TEXT REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  business_name TEXT,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  email TEXT NOT NULL,
  shipping_address TEXT,
  city TEXT,
  state TEXT,
  postcode TEXT,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  subtotal NUMERIC(10,2) DEFAULT 0.00,
  foc_items_count INTEGER DEFAULT 0,
  delivery_fee NUMERIC(10,2) DEFAULT 0.00,
  grand_total NUMERIC(10,2) DEFAULT 0.00,
  payment_method TEXT DEFAULT 'BANK_TRANSFER',
  payment_status TEXT DEFAULT 'PENDING',
  order_status TEXT DEFAULT 'ORDER_RECEIVED',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Create Order Items Table (Normalized Detail View)
CREATE TABLE IF NOT EXISTS public.order_items (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  order_id TEXT REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  unit_type TEXT DEFAULT 'CARTON',
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  line_total NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  is_foc BOOLEAN DEFAULT false
);

-- 8. Create Wholesale Requests Table
CREATE TABLE IF NOT EXISTS public.wholesale_requests (
  id TEXT PRIMARY KEY,
  business_name TEXT NOT NULL,
  contact_person TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  business_type TEXT DEFAULT 'Supermarket',
  estimated_quantity TEXT,
  products_required TEXT,
  notes TEXT,
  status TEXT DEFAULT 'NEW',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Create Website Settings Table
CREATE TABLE IF NOT EXISTS public.settings (
  id TEXT PRIMARY KEY DEFAULT 'current_settings',
  company_name TEXT,
  tagline TEXT,
  phone TEXT,
  whatsapp TEXT,
  email TEXT,
  address TEXT,
  registration_number TEXT,
  currency TEXT DEFAULT 'RM',
  default_delivery_fee NUMERIC(10,2) DEFAULT 0.00,
  low_stock_threshold INTEGER DEFAULT 10,
  bank_details JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Create Generic KV Backup Table
CREATE TABLE IF NOT EXISTS public.smt_kv_store (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES & PERMISSIONS
-- =========================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wholesale_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.smt_kv_store ENABLE ROW LEVEL SECURITY;

-- Allow Public (anon) Read/Write for all tables in FMCG Storefront
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access profiles') THEN
    CREATE POLICY "Allow public access profiles" ON public.profiles FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access brands') THEN
    CREATE POLICY "Allow public access brands" ON public.brands FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access partner_brands') THEN
    CREATE POLICY "Allow public access partner_brands" ON public.partner_brands FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access categories') THEN
    CREATE POLICY "Allow public access categories" ON public.categories FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access products') THEN
    CREATE POLICY "Allow public access products" ON public.products FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access cart') THEN
    CREATE POLICY "Allow public access cart" ON public.cart FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access orders') THEN
    CREATE POLICY "Allow public access orders" ON public.orders FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access order_items') THEN
    CREATE POLICY "Allow public access order_items" ON public.order_items FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access wholesale_requests') THEN
    CREATE POLICY "Allow public access wholesale_requests" ON public.wholesale_requests FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access settings') THEN
    CREATE POLICY "Allow public access settings" ON public.settings FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access smt_kv_store') THEN
    CREATE POLICY "Allow public access smt_kv_store" ON public.smt_kv_store FOR ALL USING (true);
  END IF;
END $$;
`;

// Helper to save key-value in smt_kv_store as primary or fallback
export const saveKvStore = async (key: string, value: any): Promise<boolean> => {
  const supabase = getSupabase();
  if (!supabase) return false;

  try {
    const { error } = await supabase
      .from('smt_kv_store')
      .upsert({ key, value, updated_at: new Date().toISOString() });

    if (error) {
      console.warn(`Supabase KV store save warning for key ${key}:`, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn(`Supabase KV store save exception for key ${key}:`, err);
    return false;
  }
};

// Helper to load key-value from smt_kv_store
export const getKvStore = async (key: string): Promise<any | null> => {
  const supabase = getSupabase();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from('smt_kv_store')
      .select('value')
      .eq('key', key)
      .single();

    if (error || !data) return null;
    return data.value;
  } catch (err) {
    return null;
  }
};

// FETCH DATA FROM SUPABASE
export const loadAllDataFromSupabase = async (): Promise<{
  products?: Product[];
  categories?: Category[];
  partnerBrands?: PartnerBrand[];
  orders?: Order[];
  wholesaleRequests?: WholesaleRequest[];
  settings?: WebsiteSettings;
}> => {
  const supabase = getSupabase();
  if (!supabase) return {};

  const results: any = {};

  try {
    // 1. Try loading products
    const { data: prods, error: pErr } = await supabase.from('products').select('*');
    if (!pErr && prods && prods.length > 0) {
      results.products = prods.map((p: any) => ({
        id: p.id,
        name: p.name,
        sku: p.sku,
        brandId: p.brand_id || 'brand-smt',
        brandName: p.brand_name || 'Sea Millenium Trade',
        categoryId: p.category_id || 'cat-1',
        categoryName: p.category_name || 'General FMCG',
        description: p.description || '',
        image: p.image || '',
        unit: p.unit || 'pack',
        piecesPerCarton: p.pieces_per_carton || 24,
        cartonPrice: Number(p.carton_price || 0),
        wholesalePrice: Number(p.wholesale_price || 0),
        retailPrice: Number(p.retail_price || 0),
        minOrderQty: p.min_order_qty || 1,
        stockQty: p.stock_qty || 0,
        reservedStock: p.reserved_stock || 0,
        status: p.status || 'ACTIVE',
        isFeatured: p.is_featured,
        isBestseller: p.is_bestseller,
        isNewArrival: p.is_new_arrival
      }));
    } else {
      // Fallback KV store check
      const kvProds = await getKvStore('products');
      if (kvProds) results.products = kvProds;
    }

    // 2. Try loading categories
    const { data: cats, error: cErr } = await supabase.from('categories').select('*');
    if (!cErr && cats && cats.length > 0) {
      results.categories = cats.map((c: any) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        displayOrder: c.display_order,
        isFeatured: c.is_featured,
        description: c.description,
        iconName: c.icon_name,
        image: c.image
      }));
    } else {
      const kvCats = await getKvStore('categories');
      if (kvCats) results.categories = kvCats;
    }

    // 3. Try loading partner brands
    const { data: pbs, error: pbErr } = await supabase.from('partner_brands').select('*');
    if (!pbErr && pbs && pbs.length > 0) {
      results.partnerBrands = pbs.map((pb: any) => ({
        id: pb.id,
        name: pb.name,
        country: pb.country,
        logo: pb.logo,
        description: pb.description,
        displayOrder: pb.display_order,
        isFeatured: pb.is_featured
      }));
    } else {
      const kvPbs = await getKvStore('partner_brands');
      if (kvPbs) results.partnerBrands = kvPbs;
    }

    // 4. Try loading orders
    const { data: ords, error: oErr } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (!oErr && ords && ords.length > 0) {
      results.orders = ords.map((o: any) => ({
        id: o.id,
        orderNumber: o.order_number,
        customerId: o.customer_id,
        customerName: o.customer_name,
        businessName: o.business_name,
        phone: o.phone,
        whatsapp: o.whatsapp,
        email: o.email,
        shippingAddress: o.shipping_address,
        city: o.city,
        state: o.state,
        postcode: o.postcode,
        items: typeof o.items === 'string' ? JSON.parse(o.items) : o.items,
        subtotal: Number(o.subtotal || 0),
        focItemsCount: o.foc_items_count || 0,
        deliveryFee: Number(o.delivery_fee || 0),
        grandTotal: Number(o.grand_total || 0),
        paymentMethod: o.payment_method,
        paymentStatus: o.payment_status,
        orderStatus: o.order_status,
        notes: o.notes,
        createdAt: o.created_at
      }));
    } else {
      const kvOrders = await getKvStore('orders');
      if (kvOrders) results.orders = kvOrders;
    }

    // 5. Try loading wholesale requests
    const { data: wrs, error: wrErr } = await supabase.from('wholesale_requests').select('*').order('created_at', { ascending: false });
    if (!wrErr && wrs && wrs.length > 0) {
      results.wholesaleRequests = wrs.map((w: any) => ({
        id: w.id,
        businessName: w.business_name,
        contactPerson: w.contact_person,
        email: w.email,
        phone: w.phone,
        businessType: w.business_type,
        estimatedQuantity: w.estimated_quantity,
        productsRequired: w.products_required,
        notes: w.notes,
        status: w.status,
        createdAt: w.created_at
      }));
    } else {
      const kvWrs = await getKvStore('wholesale_requests');
      if (kvWrs) results.wholesaleRequests = kvWrs;
    }

    // 6. Try loading settings
    const { data: st, error: stErr } = await supabase.from('settings').select('*').single();
    if (!stErr && st) {
      results.settings = {
        companyName: st.company_name,
        tagline: st.tagline,
        phone: st.phone,
        whatsapp: st.whatsapp,
        email: st.email,
        address: st.address,
        registrationNumber: st.registration_number,
        currency: st.currency,
        defaultDeliveryFee: Number(st.default_delivery_fee || 0),
        lowStockThreshold: st.low_stock_threshold || 10,
        bankDetails: typeof st.bank_details === 'string' ? JSON.parse(st.bank_details) : st.bank_details
      };
    } else {
      const kvSettings = await getKvStore('settings');
      if (kvSettings) results.settings = kvSettings;
    }

  } catch (err) {
    console.warn('Error loading from Supabase tables, using fallback state:', err);
  }

  return results;
};

// SYNC ALL DATA TO SUPABASE (Bulk Upload / Seed)
export const pushAllDataToSupabase = async (data: {
  products: Product[];
  categories: Category[];
  partnerBrands: PartnerBrand[];
  orders: Order[];
  wholesaleRequests: WholesaleRequest[];
  settings: WebsiteSettings;
}): Promise<{ success: boolean; syncedItems: number; errors: string[] }> => {
  const supabase = getSupabase();
  if (!supabase) return { success: false, syncedItems: 0, errors: ['Supabase client unavailable'] };

  const errors: string[] = [];
  let syncedItems = 0;

  // 1. Sync KV Backup store for 100% data reliability
  await saveKvStore('products', data.products);
  await saveKvStore('categories', data.categories);
  await saveKvStore('partner_brands', data.partnerBrands);
  await saveKvStore('orders', data.orders);
  await saveKvStore('wholesale_requests', data.wholesaleRequests);
  await saveKvStore('settings', data.settings);

  // 2. Sync Products
  try {
    const prodPayload = data.products.map(p => ({
      id: p.id,
      name: p.name,
      sku: p.sku,
      brand_id: p.brandId,
      brand_name: p.brandName,
      category_id: p.categoryId,
      category_name: p.categoryName,
      description: p.description,
      image: p.image,
      unit: p.unit,
      pieces_per_carton: p.piecesPerCarton,
      carton_price: p.cartonPrice,
      wholesale_price: p.wholesalePrice,
      retail_price: p.retailPrice,
      min_order_qty: p.minOrderQty,
      stock_qty: p.stockQty,
      reserved_stock: p.reservedStock,
      status: p.status,
      is_featured: p.isFeatured || false,
      is_bestseller: p.isBestseller || false,
      is_new_arrival: p.isNewArrival || false
    }));

    const { error: pErr } = await supabase.from('products').upsert(prodPayload);
    if (pErr) errors.push(`Products Table: ${pErr.message}`);
    else syncedItems += data.products.length;
  } catch (e: any) {
    errors.push(`Products Exception: ${e.message}`);
  }

  // 3. Sync Categories
  try {
    const catPayload = data.categories.map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      display_order: c.displayOrder,
      is_featured: c.isFeatured || false,
      description: c.description,
      icon_name: c.iconName,
      image: c.image
    }));

    const { error: cErr } = await supabase.from('categories').upsert(catPayload);
    if (cErr) errors.push(`Categories Table: ${cErr.message}`);
    else syncedItems += data.categories.length;
  } catch (e: any) {
    errors.push(`Categories Exception: ${e.message}`);
  }

  // 4. Sync Partner Brands
  try {
    const pbPayload = data.partnerBrands.map(pb => ({
      id: pb.id,
      name: pb.name,
      country: pb.country,
      logo: pb.logo,
      description: pb.description,
      display_order: pb.displayOrder,
      is_featured: pb.isFeatured || false
    }));

    const { error: pbErr } = await supabase.from('partner_brands').upsert(pbPayload);
    if (pbErr) errors.push(`Partner Brands Table: ${pbErr.message}`);
    else syncedItems += data.partnerBrands.length;
  } catch (e: any) {
    errors.push(`Partner Brands Exception: ${e.message}`);
  }

  // 5. Sync Orders
  try {
    const ordPayload = data.orders.map(o => ({
      id: o.id,
      order_number: o.orderNumber,
      customer_id: o.customerId,
      customer_name: o.customerName,
      business_name: o.businessName,
      phone: o.phone,
      whatsapp: o.whatsapp,
      email: o.email,
      shipping_address: o.shippingAddress,
      city: o.city,
      state: o.state,
      postcode: o.postcode,
      items: o.items,
      subtotal: o.subtotal,
      foc_items_count: o.focItemsCount,
      delivery_fee: o.deliveryFee,
      grand_total: o.grandTotal,
      payment_method: o.paymentMethod,
      payment_status: o.paymentStatus,
      order_status: o.orderStatus,
      notes: o.notes,
      created_at: o.createdAt
    }));

    const { error: oErr } = await supabase.from('orders').upsert(ordPayload);
    if (oErr) errors.push(`Orders Table: ${oErr.message}`);
    else syncedItems += data.orders.length;
  } catch (e: any) {
    errors.push(`Orders Exception: ${e.message}`);
  }

  // 6. Sync Wholesale Requests
  try {
    const wrPayload = data.wholesaleRequests.map(wr => ({
      id: wr.id,
      business_name: wr.businessName,
      contact_person: wr.contactPerson,
      email: wr.email,
      phone: wr.phone,
      business_type: wr.businessType,
      estimated_quantity: wr.estimatedQuantity,
      products_required: wr.productsRequired,
      notes: wr.notes,
      status: wr.status,
      created_at: wr.createdAt
    }));

    const { error: wrErr } = await supabase.from('wholesale_requests').upsert(wrPayload);
    if (wrErr) errors.push(`Wholesale Requests Table: ${wrErr.message}`);
    else syncedItems += data.wholesaleRequests.length;
  } catch (e: any) {
    errors.push(`Wholesale Requests Exception: ${e.message}`);
  }

  // 7. Sync Settings
  try {
    const stPayload = {
      id: 'current_settings',
      company_name: data.settings.companyName,
      tagline: data.settings.tagline,
      phone: data.settings.phone,
      whatsapp: data.settings.whatsapp,
      email: data.settings.email,
      address: data.settings.address,
      registration_number: data.settings.registrationNumber,
      currency: data.settings.currency,
      default_delivery_fee: data.settings.defaultDeliveryFee,
      low_stock_threshold: data.settings.lowStockThreshold,
      bank_details: data.settings.bankDetails,
      updated_at: new Date().toISOString()
    };

    const { error: stErr } = await supabase.from('settings').upsert(stPayload);
    if (stErr) errors.push(`Settings Table: ${stErr.message}`);
    else syncedItems += 1;
  } catch (e: any) {
    errors.push(`Settings Exception: ${e.message}`);
  }

  return {
    success: errors.length === 0,
    syncedItems,
    errors
  };
};

// INDIVIDUAL REALTIME UPDATE HELPERS
export const saveSingleOrderToSupabase = async (order: Order) => {
  const supabase = getSupabase();
  if (!supabase) return;

  const payload = {
    id: order.id,
    order_number: order.orderNumber,
    customer_id: order.customerId,
    customer_name: order.customerName,
    business_name: order.businessName,
    phone: order.phone,
    whatsapp: order.whatsapp,
    email: order.email,
    shipping_address: order.shippingAddress,
    city: order.city,
    state: order.state,
    postcode: order.postcode,
    items: order.items,
    subtotal: order.subtotal,
    foc_items_count: order.focItemsCount,
    delivery_fee: order.deliveryFee,
    grand_total: order.grandTotal,
    payment_method: order.paymentMethod,
    payment_status: order.paymentStatus,
    order_status: order.orderStatus,
    notes: order.notes,
    created_at: order.createdAt
  };

  try {
    await supabase.from('orders').upsert(payload);
  } catch (err) {
    console.warn('Failed individual order sync to Supabase table:', err);
  }
};

export const saveSingleWholesaleRequestToSupabase = async (wr: WholesaleRequest) => {
  const supabase = getSupabase();
  if (!supabase) return;

  const payload = {
    id: wr.id,
    business_name: wr.businessName,
    contact_person: wr.contactPerson,
    email: wr.email,
    phone: wr.phone,
    business_type: wr.businessType,
    estimated_quantity: wr.estimatedQuantity,
    products_required: wr.productsRequired,
    notes: wr.notes,
    status: wr.status,
    created_at: wr.createdAt
  };

  try {
    await supabase.from('wholesale_requests').upsert(payload);
  } catch (err) {
    console.warn('Failed wholesale request sync to Supabase table:', err);
  }
};

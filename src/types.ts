export type UserRole = 'ADMIN' | 'SALES_STAFF' | 'CUSTOMER';

export type CustomerType = 
  | 'RETAIL' 
  | 'GROCERY_SHOP' 
  | 'MINI_MARKET' 
  | 'SUPERMARKET' 
  | 'RESTAURANT' 
  | 'CAFE' 
  | 'WHOLESALER' 
  | 'DISTRIBUTOR' 
  | 'BUSINESS';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  role: UserRole;
  customerType?: CustomerType;
  businessName?: string;
  address?: string;
  city?: string;
  state?: string;
  postcode?: string;
  createdAt: string;
}

export interface Subcategory {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
  iconName?: string;
  description?: string;
  subcategories?: Subcategory[];
  isFeatured?: boolean;
  displayOrder: number;
}

export interface Brand {
  id: string;
  name: string;
  logo?: string;
  country?: string;
  description?: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  logo?: string;
  country?: string;
  description?: string;
  displayOrder: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode?: string;
  brandId: string;
  brandName: string;
  categoryId: string;
  categoryName: string;
  subcategoryId?: string;
  subcategoryName?: string;
  description: string;
  image: string;
  additionalImages?: string[];
  size?: string;
  unit: string; // e.g. 'pack', 'bottle', 'carton', 'kg', 'pcs'
  piecesPerCarton: number;
  cartonPrice: number;
  wholesalePrice: number;
  retailPrice: number;
  promotionalPrice?: number;
  minOrderQty: number; // in units or cartons
  stockQty: number; // in cartons or units
  reservedStock: number;
  availableStock: number;
  focRule?: {
    minCartons: number;
    freeCartons: number;
  };
  status: 'ACTIVE' | 'INACTIVE';
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  expiryDate?: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number; // number of units or cartons
  unitType: 'CARTON' | 'PIECE';
  price: number;
  focQuantity: number; // free bonus items calculated
  subtotal: number;
}

export type OrderStatus = 
  | 'ORDER_RECEIVED' 
  | 'ORDER_CONFIRMED' 
  | 'PROCESSING' 
  | 'PACKED' 
  | 'OUT_FOR_DELIVERY' 
  | 'DELIVERED' 
  | 'CANCELLED';

export type PaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'PAID';
export type PaymentMethod = 'CASH_ON_DELIVERY' | 'BANK_TRANSFER' | 'ONLINE_PAYMENT';

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitType: 'CARTON' | 'PIECE';
  unitPrice: number;
  focQuantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId?: string;
  customerName: string;
  businessName?: string;
  phone: string;
  whatsapp?: string;
  email: string;
  shippingAddress: string;
  city: string;
  state: string;
  postcode: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  focItemsCount: number;
  deliveryFee: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PromotionRule {
  id: string;
  title: string;
  description: string;
  code?: string;
  type: 'DISCOUNT' | 'SPECIAL_PRICE' | 'BULK_DISCOUNT' | 'BUY_X_GET_Y' | 'FOC' | 'CARTON_PROMO';
  minCartons?: number;
  focCartons?: number;
  discountPercentage?: number;
  promotionalPrice?: number;
  isActive: boolean;
  startDate?: string;
  endDate?: string;
}

export interface WholesaleRequest {
  id: string;
  businessName: string;
  contactPerson: string;
  phone: string;
  whatsapp?: string;
  email: string;
  businessType: CustomerType;
  address: string;
  productsRequired: string;
  estimatedQuantity: string;
  message?: string;
  status: 'NEW' | 'CONTACTED' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export interface InventoryTransaction {
  id: string;
  productId: string;
  productName: string;
  type: 'STOCK_IN' | 'STOCK_OUT' | 'ADJUSTMENT' | 'DAMAGED' | 'RESERVED';
  quantity: number;
  reason: string;
  date: string;
  performedBy: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  order: Order;
  issuedDate: string;
  dueDate: string;
  totalAmount: number;
  paidAmount: number;
  balance: number;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
}

export interface WebsiteSettings {
  companyName: string;
  shortName: string;
  tagline: string;
  logoUrl: string;
  announcementBarText: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  businessHours: string;
  currency: string;
  taxRate: number;
  defaultDeliveryFee: number;
  minOrderAmount: number;
  lowStockThreshold: number;
  invoicePrefix: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    whatsapp?: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'UNREAD' | 'READ' | 'REPLIED';
  createdAt: string;
}

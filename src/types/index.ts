export type Language = 'en' | 'te';

export type MenuCategory = 
  | 'all'
  | 'veg-starters'
  | 'non-veg-starters'
  | 'chicken-specials'
  | 'mutton-specials'
  | 'biryani'
  | 'andhra-meals'
  | 'south-indian'
  | 'rice-noodles'
  | 'beverages'
  | 'desserts';

export interface MenuItem {
  id: string;
  name: string;
  teluguName: string;
  category: MenuCategory;
  price: number;
  description: string;
  teluguDescription: string;
  isVeg: boolean;
  isSpicy?: boolean;
  spiceLevel?: 1 | 2 | 3; // 1: Mild, 2: Medium, 3: Hot Andhra
  isBestseller?: boolean;
  image: string;
  portion?: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  instructions?: string;
}

export type OrderType = 'dine-in' | 'takeaway' | 'delivery';

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface OrderDetails {
  orderType: OrderType;
  customerName: string;
  phoneNumber: string;
  addressOrTable: string;
  specialInstructions?: string;
  items: CartItem[];
  subtotal: number;
  taxes: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending' | 'pay-on-delivery';
  transactionRef?: string;
}

export interface ReservationFormData {
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'family-hall' | 'main-dining' | 'ac-private';
  specialRequests: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  theme: string;
  teluguTheme: string;
  comment: string;
  teluguComment: string;
  verified: boolean;
  likes?: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  teluguTitle: string;
  category: 'interior' | 'atmosphere' | 'food' | 'exterior';
  imageUrl: string;
  description: string;
  teluguDescription: string;
  isRealAsset?: boolean;
}

export type DeliveryStatus = 
  | 'placed'
  | 'preparing'
  | 'packed'
  | 'out_for_delivery'
  | 'delivered';

export interface TrackedOrder {
  orderId: string;
  customerName: string;
  customerPhone: string;
  addressOrTable: string;
  orderType: OrderType;
  status: DeliveryStatus;
  statusTimestamp: string;
  riderName: string;
  riderPhone: string;
  riderVehicle: string;
  estimatedMinutes: number;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  taxes: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: string;
  trackingUrl: string;
  outForDeliveryNotified?: boolean;
  createdAt: string;
}

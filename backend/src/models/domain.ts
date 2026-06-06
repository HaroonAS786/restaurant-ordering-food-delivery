export type UserRole = "customer" | "restaurant_admin" | "admin";
export type FulfillmentType = "pickup" | "delivery";
export type OrderStatus =
  | "placed"
  | "confirmed"
  | "preparing"
  | "ready"
  | "out_for_delivery"
  | "completed"
  | "canceled";
export type PaymentStatus = "requires_payment_method" | "authorized" | "paid" | "failed" | "refunded";
export type NotificationChannel = "push" | "email" | "sms";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export type PublicUser = Omit<User, "passwordHash">;

export interface Restaurant {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  cuisine: string;
  rating: number;
  deliveryMinutes: string;
  deliveryFee: number;
  currency: string;
  address: string;
  city: string;
  openNow: boolean;
  heroColor: string;
  createdAt: string;
  updatedAt: string;
}

export interface MenuCategory {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  menuCategoryId: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  calories?: number;
  popular: boolean;
  available: boolean;
}

export interface MenuItemAddon {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
}

export interface Cart {
  id: string;
  userId: string;
  restaurantId?: string;
  couponId?: string;
  fulfillmentType: FulfillmentType;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  cartId: string;
  menuItemId: string;
  quantity: number;
  addonIds: string[];
  specialInstructions?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountPercent?: number;
  discountAmount?: number;
  minSubtotal: number;
  active: boolean;
  expiresAt?: string;
}

export interface DeliveryAddress {
  id: string;
  userId: string;
  label: string;
  line1: string;
  city: string;
  postalCode?: string;
  instructions?: string;
}

export interface Order {
  id: string;
  userId: string;
  restaurantId: string;
  deliveryAddressId?: string;
  fulfillmentType: FulfillmentType;
  couponId?: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  menuItemId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  addonNames: string[];
  lineTotal: number;
}

export interface Payment {
  id: string;
  userId: string;
  orderId?: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  provider: string;
  clientSecret: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  orderId?: string;
  channel: NotificationChannel;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

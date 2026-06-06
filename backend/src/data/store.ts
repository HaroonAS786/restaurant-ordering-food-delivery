import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import {
  Cart,
  CartItem,
  Coupon,
  DeliveryAddress,
  MenuCategory,
  MenuItem,
  MenuItemAddon,
  Notification,
  Order,
  OrderItem,
  Payment,
  PublicUser,
  Restaurant,
  User
} from "../models/domain";

export const now = () => new Date().toISOString();
export const id = () => randomUUID();

export const db = {
  users: new Map<string, User>(),
  restaurants: new Map<string, Restaurant>(),
  menuCategories: new Map<string, MenuCategory>(),
  menuItems: new Map<string, MenuItem>(),
  menuItemAddons: new Map<string, MenuItemAddon>(),
  carts: new Map<string, Cart>(),
  cartItems: new Map<string, CartItem>(),
  coupons: new Map<string, Coupon>(),
  orders: new Map<string, Order>(),
  orderItems: new Map<string, OrderItem>(),
  payments: new Map<string, Payment>(),
  deliveryAddresses: new Map<string, DeliveryAddress>(),
  notifications: new Map<string, Notification>()
};

export const toPublicUser = (user: User): PublicUser => {
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return publicUser;
};

const createSeedUser = async (
  name: string,
  email: string,
  role: User["role"],
  phone?: string
) => {
  const createdAt = now();
  const user: User = {
    id: id(),
    name,
    email,
    role,
    phone,
    passwordHash: await bcrypt.hash("password123", 10),
    createdAt,
    updatedAt: createdAt
  };

  db.users.set(user.id, user);
  return user;
};

const createRestaurant = (
  ownerId: string,
  input: Omit<Restaurant, "id" | "ownerId" | "createdAt" | "updatedAt">
) => {
  const createdAt = now();
  const restaurant: Restaurant = {
    id: id(),
    ownerId,
    ...input,
    createdAt,
    updatedAt: createdAt
  };

  db.restaurants.set(restaurant.id, restaurant);
  return restaurant;
};

const createCategory = (
  restaurantId: string,
  name: string,
  description: string,
  sortOrder: number
) => {
  const category: MenuCategory = {
    id: id(),
    restaurantId,
    name,
    description,
    sortOrder
  };
  db.menuCategories.set(category.id, category);
  return category;
};

const createMenuItem = (
  restaurantId: string,
  menuCategoryId: string,
  input: Omit<MenuItem, "id" | "restaurantId" | "menuCategoryId">
) => {
  const item: MenuItem = {
    id: id(),
    restaurantId,
    menuCategoryId,
    ...input
  };
  db.menuItems.set(item.id, item);
  return item;
};

const createAddon = (menuItemId: string, name: string, price: number) => {
  const addon: MenuItemAddon = {
    id: id(),
    menuItemId,
    name,
    price
  };
  db.menuItemAddons.set(addon.id, addon);
  return addon;
};

const createCoupon = (input: Omit<Coupon, "id">) => {
  const coupon: Coupon = {
    id: id(),
    ...input
  };
  db.coupons.set(coupon.id, coupon);
  return coupon;
};

export const getOrCreateCart = (userId: string) => {
  const existing = [...db.carts.values()].find((cart) => cart.userId === userId);

  if (existing) {
    return existing;
  }

  const createdAt = now();
  const cart: Cart = {
    id: id(),
    userId,
    fulfillmentType: "delivery",
    createdAt,
    updatedAt: createdAt
  };
  db.carts.set(cart.id, cart);
  return cart;
};

export const createNotification = (
  input: Omit<Notification, "id" | "read" | "createdAt">
) => {
  const notification: Notification = {
    id: id(),
    ...input,
    read: false,
    createdAt: now()
  };
  db.notifications.set(notification.id, notification);
  return notification;
};

export const enrichMenuItem = (item: MenuItem) => ({
  ...item,
  addons: [...db.menuItemAddons.values()].filter((addon) => addon.menuItemId === item.id)
});

export const enrichRestaurant = (restaurant: Restaurant) => ({
  ...restaurant,
  owner: db.users.get(restaurant.ownerId)
    ? toPublicUser(db.users.get(restaurant.ownerId)!)
    : undefined
});

export const calculateCartTotals = (cart: Cart) => {
  const restaurant = cart.restaurantId ? db.restaurants.get(cart.restaurantId) : undefined;
  const items = [...db.cartItems.values()].filter((item) => item.cartId === cart.id);
  const enrichedItems = items.map((cartItem) => {
    const menuItem = db.menuItems.get(cartItem.menuItemId);
    const addons = cartItem.addonIds
      .map((addonId) => db.menuItemAddons.get(addonId))
      .filter(Boolean) as MenuItemAddon[];
    const addonTotal = addons.reduce((sum, addon) => sum + addon.price, 0);
    const unitPrice = (menuItem?.price ?? 0) + addonTotal;

    return {
      ...cartItem,
      menuItem,
      addons,
      lineTotal: unitPrice * cartItem.quantity
    };
  });

  const subtotal = enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const coupon = cart.couponId ? db.coupons.get(cart.couponId) : undefined;
  const discount = coupon
    ? Math.min(
        subtotal,
        coupon.discountPercent
          ? subtotal * (coupon.discountPercent / 100)
          : coupon.discountAmount ?? 0
      )
    : 0;
  const deliveryFee = cart.fulfillmentType === "delivery" ? restaurant?.deliveryFee ?? 0 : 0;
  const tax = Math.round((subtotal - discount) * 0.08 * 100) / 100;
  const total = Math.round((subtotal - discount + deliveryFee + tax) * 100) / 100;

  return {
    cart,
    restaurant,
    items: enrichedItems,
    coupon,
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(discount * 100) / 100,
    deliveryFee,
    tax,
    total,
    currency: restaurant?.currency ?? "USD"
  };
};

export const seedDemoData = async () => {
  if (db.users.size > 0) {
    return;
  }

  await createSeedUser("Food Admin", "admin@food.test", "admin");
  const customer = await createSeedUser(
    "Ava Morgan",
    "customer@food.test",
    "customer",
    "+1 555 0137"
  );
  const owner = await createSeedUser(
    "Lina Patel",
    "owner@food.test",
    "restaurant_admin",
    "+1 555 0192"
  );

  const bloom = createRestaurant(owner.id, {
    name: "Bloom Kitchen",
    description:
      "Premium bowls, sourdough sandwiches, fresh bakery items, and fast local delivery.",
    cuisine: "Modern cafe",
    rating: 4.8,
    deliveryMinutes: "25-35",
    deliveryFee: 3.49,
    currency: "USD",
    address: "128 Market Street",
    city: "Austin",
    openNow: true,
    heroColor: "#F97316"
  });

  const noodle = createRestaurant(owner.id, {
    name: "Midnight Noodle Bar",
    description:
      "Ghost kitchen noodles, dumplings, and late-night comfort bowls for pickup or delivery.",
    cuisine: "Asian fusion",
    rating: 4.7,
    deliveryMinutes: "30-40",
    deliveryFee: 4.25,
    currency: "USD",
    address: "42 Cloud Kitchen Lane",
    city: "Austin",
    openNow: true,
    heroColor: "#DC2626"
  });

  const bowls = createCategory(bloom.id, "Signature Bowls", "Warm grains, proteins, greens, and sauces.", 1);
  const bakery = createCategory(bloom.id, "Bakery and Drinks", "Fresh pastries, coffee, and house drinks.", 2);
  const noodles = createCategory(noodle.id, "Noodles", "Comfort noodle bowls and spicy house specials.", 1);

  const harvest = createMenuItem(bloom.id, bowls.id, {
    name: "Harvest Chicken Bowl",
    description: "Herb chicken, roasted vegetables, quinoa, avocado, and lemon tahini.",
    price: 14.5,
    currency: "USD",
    imageUrl: "https://example.com/harvest-chicken-bowl.jpg",
    calories: 620,
    popular: true,
    available: true
  });
  const salmon = createMenuItem(bloom.id, bowls.id, {
    name: "Miso Salmon Bowl",
    description: "Miso salmon, sushi rice, cucumber, edamame, pickled ginger, and sesame.",
    price: 17.25,
    currency: "USD",
    imageUrl: "https://example.com/miso-salmon-bowl.jpg",
    calories: 690,
    popular: true,
    available: true
  });
  const croissant = createMenuItem(bloom.id, bakery.id, {
    name: "Almond Croissant",
    description: "Buttery croissant with almond cream and toasted almonds.",
    price: 5.75,
    currency: "USD",
    imageUrl: "https://example.com/almond-croissant.jpg",
    calories: 420,
    popular: false,
    available: true
  });
  const ramen = createMenuItem(noodle.id, noodles.id, {
    name: "Spicy Shoyu Ramen",
    description: "Chicken broth, chili oil, noodles, egg, scallions, and bamboo shoots.",
    price: 16.5,
    currency: "USD",
    imageUrl: "https://example.com/spicy-shoyu-ramen.jpg",
    calories: 780,
    popular: true,
    available: true
  });

  createAddon(harvest.id, "Extra avocado", 2);
  createAddon(harvest.id, "Double chicken", 4);
  createAddon(salmon.id, "Extra salmon", 5);
  createAddon(salmon.id, "Chili crisp", 1);
  createAddon(croissant.id, "Iced latte combo", 4);
  createAddon(ramen.id, "Soft egg", 2);
  createAddon(ramen.id, "Extra noodles", 3);

  createCoupon({
    code: "WELCOME15",
    description: "15% off your first order.",
    discountPercent: 15,
    minSubtotal: 10,
    active: true,
    expiresAt: "2026-12-31T23:59:59.000Z"
  });
  createCoupon({
    code: "LOCAL5",
    description: "$5 off local delivery orders over $30.",
    discountAmount: 5,
    minSubtotal: 30,
    active: true
  });

  const address: DeliveryAddress = {
    id: id(),
    userId: customer.id,
    label: "Home",
    line1: "900 East 6th Street",
    city: "Austin",
    postalCode: "78702",
    instructions: "Leave at lobby desk."
  };
  db.deliveryAddresses.set(address.id, address);

  const cart = getOrCreateCart(customer.id);
  cart.restaurantId = bloom.id;
  cart.updatedAt = now();
  db.carts.set(cart.id, cart);

  const cartItem: CartItem = {
    id: id(),
    cartId: cart.id,
    menuItemId: harvest.id,
    quantity: 1,
    addonIds: [],
    specialInstructions: "Sauce on the side.",
    createdAt: now(),
    updatedAt: now()
  };
  db.cartItems.set(cartItem.id, cartItem);

  createNotification({
    userId: customer.id,
    channel: "push",
    title: "Welcome to Bloom Kitchen",
    body: "Your cart is ready whenever hunger shows up."
  });
};

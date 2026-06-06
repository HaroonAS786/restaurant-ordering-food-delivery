import { calculateCartTotals, db, getOrCreateCart, id, now } from "../data/store";
import { CartItem, FulfillmentType, User } from "../models/domain";
import { badRequest, notFound } from "../utils/httpError";

export const addCartItem = (
  user: User,
  input: {
    menuItemId: string;
    quantity?: number;
    addonIds?: string[];
    specialInstructions?: string;
    fulfillmentType?: FulfillmentType;
  }
) => {
  const menuItem = db.menuItems.get(input.menuItemId);

  if (!menuItem || !menuItem.available) {
    throw notFound("Menu item not found");
  }

  const addonIds = input.addonIds ?? [];
  for (const addonId of addonIds) {
    const addon = db.menuItemAddons.get(addonId);
    if (!addon || addon.menuItemId !== menuItem.id) {
      throw badRequest("One or more add-ons are invalid for this menu item");
    }
  }

  const cart = getOrCreateCart(user.id);
  if (cart.restaurantId && cart.restaurantId !== menuItem.restaurantId) {
    [...db.cartItems.values()]
      .filter((cartItem) => cartItem.cartId === cart.id)
      .forEach((cartItem) => db.cartItems.delete(cartItem.id));
    cart.couponId = undefined;
  }

  cart.restaurantId = menuItem.restaurantId;
  cart.fulfillmentType = input.fulfillmentType ?? cart.fulfillmentType;
  cart.updatedAt = now();
  db.carts.set(cart.id, cart);

  const existing = [...db.cartItems.values()].find(
    (cartItem) =>
      cartItem.cartId === cart.id &&
      cartItem.menuItemId === menuItem.id &&
      JSON.stringify(cartItem.addonIds.sort()) === JSON.stringify([...addonIds].sort()) &&
      cartItem.specialInstructions === input.specialInstructions
  );

  if (existing) {
    existing.quantity += input.quantity ?? 1;
    existing.updatedAt = now();
    db.cartItems.set(existing.id, existing);
    return calculateCartTotals(cart);
  }

  const cartItem: CartItem = {
    id: id(),
    cartId: cart.id,
    menuItemId: menuItem.id,
    quantity: input.quantity ?? 1,
    addonIds,
    specialInstructions: input.specialInstructions?.trim(),
    createdAt: now(),
    updatedAt: now()
  };

  db.cartItems.set(cartItem.id, cartItem);
  return calculateCartTotals(cart);
};

export const getCart = (user: User) => calculateCartTotals(getOrCreateCart(user.id));

export const setCartFulfillment = (user: User, fulfillmentType: FulfillmentType) => {
  const cart = getOrCreateCart(user.id);
  cart.fulfillmentType = fulfillmentType;
  cart.updatedAt = now();
  db.carts.set(cart.id, cart);
  return calculateCartTotals(cart);
};

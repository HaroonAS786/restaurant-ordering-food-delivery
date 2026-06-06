import {
  calculateCartTotals,
  createNotification,
  db,
  getOrCreateCart,
  id,
  now
} from "../data/store";
import { Order, OrderItem, OrderStatus, User } from "../models/domain";
import { badRequest, forbidden, notFound } from "../utils/httpError";

export const createOrder = (
  user: User,
  input: {
    fulfillmentType?: "pickup" | "delivery";
    deliveryAddressId?: string;
  }
) => {
  const cart = getOrCreateCart(user.id);
  const totals = calculateCartTotals(cart);

  if (!cart.restaurantId || totals.items.length === 0) {
    throw badRequest("Cart is empty");
  }

  const fulfillmentType = input.fulfillmentType ?? cart.fulfillmentType;
  const deliveryAddressId =
    fulfillmentType === "delivery"
      ? input.deliveryAddressId ??
        [...db.deliveryAddresses.values()].find((address) => address.userId === user.id)?.id
      : undefined;

  if (fulfillmentType === "delivery" && !deliveryAddressId) {
    throw badRequest("Delivery address is required");
  }

  const createdAt = now();
  const order: Order = {
    id: id(),
    userId: user.id,
    restaurantId: cart.restaurantId,
    deliveryAddressId,
    fulfillmentType,
    couponId: cart.couponId,
    subtotal: totals.subtotal,
    discount: totals.discount,
    deliveryFee: fulfillmentType === "delivery" ? totals.deliveryFee : 0,
    tax: totals.tax,
    total: fulfillmentType === "delivery" ? totals.total : totals.total - totals.deliveryFee,
    currency: totals.currency,
    status: "placed",
    createdAt,
    updatedAt: createdAt
  };

  db.orders.set(order.id, order);

  totals.items.forEach((item) => {
    const orderItem: OrderItem = {
      id: id(),
      orderId: order.id,
      menuItemId: item.menuItemId,
      name: item.menuItem?.name ?? "Menu item",
      unitPrice: item.menuItem?.price ?? 0,
      quantity: item.quantity,
      addonNames: item.addons.map((addon) => addon.name),
      lineTotal: item.lineTotal
    };
    db.orderItems.set(orderItem.id, orderItem);
  });

  [...db.cartItems.values()]
    .filter((cartItem) => cartItem.cartId === cart.id)
    .forEach((cartItem) => db.cartItems.delete(cartItem.id));
  cart.couponId = undefined;
  cart.updatedAt = now();
  db.carts.set(cart.id, cart);

  createNotification({
    userId: user.id,
    orderId: order.id,
    channel: "push",
    title: "Order placed",
    body: "Your order was received and is waiting for restaurant confirmation."
  });

  return enrichOrder(order);
};

export const enrichOrder = (order: Order) => ({
  ...order,
  restaurant: db.restaurants.get(order.restaurantId),
  deliveryAddress: order.deliveryAddressId
    ? db.deliveryAddresses.get(order.deliveryAddressId)
    : undefined,
  items: [...db.orderItems.values()].filter((item) => item.orderId === order.id),
  payment: [...db.payments.values()].find((payment) => payment.orderId === order.id),
  notifications: [...db.notifications.values()].filter(
    (notification) => notification.orderId === order.id
  )
});

export const listMyOrders = (user: User) =>
  [...db.orders.values()]
    .filter((order) => order.userId === user.id || user.role === "admin")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(enrichOrder);

export const getOrder = (user: User, orderId: string) => {
  const order = db.orders.get(orderId);

  if (!order) {
    throw notFound("Order not found");
  }

  if (user.role !== "admin" && order.userId !== user.id) {
    throw forbidden();
  }

  return enrichOrder(order);
};

export const updateOrderStatus = (
  user: User,
  orderId: string,
  status: OrderStatus
) => {
  const order = db.orders.get(orderId);

  if (!order) {
    throw notFound("Order not found");
  }

  const restaurant = db.restaurants.get(order.restaurantId);
  if (
    user.role !== "admin" &&
    !(user.role === "restaurant_admin" && restaurant?.ownerId === user.id)
  ) {
    throw forbidden("Only the restaurant or admin can update order status");
  }

  order.status = status;
  order.updatedAt = now();
  db.orders.set(order.id, order);

  createNotification({
    userId: order.userId,
    orderId: order.id,
    channel: "push",
    title: "Order update",
    body: `Your order is now ${status.replace(/_/g, " ")}.`
  });

  return enrichOrder(order);
};

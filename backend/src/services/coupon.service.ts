import { calculateCartTotals, db, getOrCreateCart, now } from "../data/store";
import { User } from "../models/domain";
import { badRequest, notFound } from "../utils/httpError";

export const validateCoupon = (user: User, code: string) => {
  const coupon = [...db.coupons.values()].find(
    (item) => item.code.toLowerCase() === code.toLowerCase().trim()
  );

  if (!coupon || !coupon.active) {
    throw notFound("Coupon not found");
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    throw badRequest("Coupon has expired");
  }

  const cart = getOrCreateCart(user.id);
  const totals = calculateCartTotals(cart);

  if (totals.subtotal < coupon.minSubtotal) {
    throw badRequest(`Coupon requires a subtotal of at least ${coupon.minSubtotal}`);
  }

  cart.couponId = coupon.id;
  cart.updatedAt = now();
  db.carts.set(cart.id, cart);

  return calculateCartTotals(cart);
};

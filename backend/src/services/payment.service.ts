import { env } from "../config/env";
import { db, id, now } from "../data/store";
import { Payment, User } from "../models/domain";
import { forbidden, notFound } from "../utils/httpError";

export const createPaymentIntent = (
  user: User,
  input: {
    orderId?: string;
    amount: number;
    currency?: string;
  }
) => {
  if (input.orderId) {
    const order = db.orders.get(input.orderId);
    if (!order) {
      throw notFound("Order not found");
    }
    if (user.role !== "admin" && order.userId !== user.id) {
      throw forbidden();
    }
  }

  const payment: Payment = {
    id: id(),
    userId: user.id,
    orderId: input.orderId,
    amount: input.amount,
    currency: input.currency ?? "USD",
    status: "requires_payment_method",
    provider: env.paymentProvider,
    clientSecret: `mock_food_pi_${id().replace(/-/g, "")}_secret`,
    createdAt: now()
  };

  db.payments.set(payment.id, payment);
  return payment;
};

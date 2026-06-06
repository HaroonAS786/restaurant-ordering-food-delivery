import dotenv from "dotenv";

dotenv.config();

const parseOrigins = (value: string | undefined) => {
  if (!value || value.trim() === "*") {
    return "*";
  }

  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const env = {
  port: Number(process.env.PORT ?? 5010),
  host: process.env.HOST ?? "127.0.0.1",
  jwtSecret:
    process.env.JWT_SECRET ??
    "dev-only-secret-change-before-using-this-outside-local-demo",
  corsOrigin: parseOrigins(process.env.CORS_ORIGIN),
  paymentProvider: process.env.PAYMENT_PROVIDER ?? "mock"
};

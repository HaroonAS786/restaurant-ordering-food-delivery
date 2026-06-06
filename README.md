# Restaurant Ordering and Food Delivery MVP

A demo-ready restaurant ordering and food delivery product with a React Native Expo mobile app and a Node.js TypeScript backend. It is designed for restaurants, cafes, ghost kitchens, local food businesses, bakeries, and cloud kitchens.

## Project Structure

- `mobile/` - Expo React Native app with splash, onboarding, auth, restaurant home, menu categories, food item details, add-ons, cart, coupon, pickup/delivery selection, checkout, order tracking, order history, and user profile.
- `backend/` - Node.js TypeScript API with JWT auth, restaurants, menu categories, menu items, add-ons, cart, coupons, orders, status updates, mock payments, delivery addresses, and push-notification-ready records.
- `docs/api.http` - REST client examples for the required endpoints and demo credentials.

## Backend Quick Start

```bash
cd backend
npm install
npm run build
npm start
```

The API listens on `http://127.0.0.1:5010` by default.

Demo users all use password `password123`:

- Customer: `customer@food.test`
- Restaurant admin: `owner@food.test`
- Admin: `admin@food.test`

Environment variables:

```bash
PORT=5010
HOST=127.0.0.1
JWT_SECRET=change-me
CORS_ORIGIN=*
PAYMENT_PROVIDER=mock
```

## Mobile Quick Start

```bash
cd mobile
npm install
npm start
```

Then open the Expo app with Expo Go, iOS simulator, Android emulator, or a local development build.

## Implemented Mobile Screens

- Splash screen
- Customer onboarding
- Login and signup
- Restaurant home screen
- Menu category screen
- Food item details screen
- Add-ons and customization screen
- Cart screen
- Coupon apply screen
- Pickup/delivery selection
- Checkout screen
- Order tracking screen
- Order history screen
- User profile screen

## Implemented Backend Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `GET /users/me`
- `GET /restaurants`
- `GET /restaurants/:id`
- `GET /restaurants/:id/menu`
- `POST /cart/items`
- `GET /cart`
- `PATCH /cart/fulfillment`
- `POST /coupons/validate`
- `POST /orders`
- `GET /orders/my`
- `GET /orders/:id`
- `PATCH /orders/:id/status`
- `POST /payments/create-intent`
- `GET /notifications`
- `GET /admin/summary`

## Notes

This MVP uses in-memory storage so it can run quickly without database setup. The domain models mirror the requested database entities and can be moved to PostgreSQL, MySQL, MongoDB, Prisma, or TypeORM in the next iteration.

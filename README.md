# Bastar Maart (Phase 1 MVP)

Mobile-first hyperlocal quick-commerce starter built with Next.js + Firebase.

## Implemented Scope

- Customer flow pages: home, products, product detail, cart, checkout, order confirmation.
- Admin panel pages: products management and orders management.
- Firebase client initialization for Auth, Firestore, and Storage.
- Firestore security rules for:
  - Admin-only product writes
  - User-only own profile read/write
  - User-only own orders read, admin can read/update all
- MVP data model types for products and orders.

## Project Structure

- `app/` - Next.js App Router pages.
- `components/` - Reusable UI components.
- `lib/` - Firebase setup + TypeScript models + mock data.
- `firebase/firestore.rules` - Security rules.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` from `.env.example` and add Firebase keys.
3. Run locally:
   ```bash
   npm run dev
   ```

## Firestore Collections

- `users`
- `admins`
- `products`
- `orders`

Order fields:

- `userId`
- `customerName`
- `phone`
- `address`
- `items[]`
- `totalAmount`
- `paymentType` (`COD`)
- `status` (`Pending` | `Packed` | `Out for Delivery` | `Delivered`)
- `createdAt`

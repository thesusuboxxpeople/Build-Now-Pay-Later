# BNPL Ghana - Mobile API Design (Draft)

Ngrok url ngrok http --url=humoursome-benignly-isreal.ngrok-free.dev --host-header=bnpl-api.test https://bnpl-api.test

This document specifies the backend API and database schema to support the BNPL Ghana mobile app. It’s organized by feature and maps directly to the app screens/components in this repository.

The API is designed REST-first with JWT auth, supports pagination/filtering, and is ready for RTK Query integration.

## Conventions

- Base URL: `https://api.bnplghana.com/v1`
- Auth: Bearer JWT in `Authorization: Bearer <token>`
- Request/Response: JSON (UTF-8)
- Dates: ISO-8601 strings (UTC)
- Currency: Ghana Cedi (₵) values returned as integer pesewas and formatted strings
- Pagination: `?page=1&limit=20` → returns `{ data, meta: { page, limit, total, totalPages } }`
- Sorting: `?sort=-createdAt,title` (minus = desc)
- Filtering: simple query params (e.g., `?type=rent&city=Accra`)
- Error format:
  ```json
  { "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [{"path":"field","message":"..."}] } }
  ```

## Authentication & Users

### Endpoints

- POST /auth/register
  - Body: `{ phone?, email?, otp }`
  - Returns: `{ accessToken, refreshToken, user }`

- POST /auth/login
  - Body: `{ phone?, email?, password }`
  - Behavior: creates account on first login if not existing; `profileComplete=false`
  - Returns: `{ accessToken, refreshToken, user }`

- POST /auth/refresh
  - Body: `{ refreshToken }`
  - Returns: `{ accessToken, refreshToken }`

- POST /auth/logout
  - Header: `Authorization`
  - Returns: `204`

- POST /auth/forgot-password
  - Body: `{ phone? | email? }` → sends OTP
  - Returns: `202`

- POST /auth/reset-password
  - Body: `{ otp, newPassword }`
  - Returns: `204`

- GET /users/me
  - Returns: `user`

- PATCH /users/me
  - Body: partial user update (personal info, address, socials, businessName, bio)
  - Returns: updated `user`

### User Model (AuthUserInfo)

```
User {
  id: uuid
  phone?: string
  email?: string
  fullName?: string
  gender?: 'Male'|'Female'|'Other'
  dateOfBirth?: string (ISO)
  customerType: 'buyer'|'lister'
  role?: 'buyer'|'lister'|'admin'
  businessName?: string
  profileComplete: boolean
  // Address
  streetAddress?: string
  city?: string
  region?: string
  postalCode?: string
  // Lister profile
  bio?: string
  website?: string
  facebook?: string
  instagram?: string
  linkedin?: string
  // System
  createdAt: datetime
  updatedAt: datetime
}
```

## Onboarding

- PATCH /users/me/onboarding
  - Body: `{ fullName, dateOfBirth, gender, customerType, businessName? }`
  - Returns: updated `user` with `profileComplete=true`

## Properties

### Endpoints

- GET /properties
  - Query: `type=rent|sell|booking`, `city`, `area`, `minPrice`, `maxPrice`, `search`, `page`, `limit`, `sort`
  - Returns: paginated properties

- GET /properties/:id
  - Returns: property details (with media, amenities, stats summary)

- POST /properties (lister)
  - Body: see PropertyCreate payload below
  - Returns: created property

- PATCH /properties/:id (lister)
  - Body: partial update
  - Returns: updated property

- DELETE /properties/:id (lister)
  - Returns: `204`

- POST /properties/:id/media/images (lister)
  - Multipart images (limit 10) and optional primary image selection
  - Returns: media records

- DELETE /properties/:id/media/:mediaId (lister)
  - Returns: `204`

### Models

```
Property {
  id: uuid
  listerId: uuid (User)
  title: string
  type: 'rent'|'sell'|'booking'
  priceCedi: integer (pesewas)
  city: string
  area: string
  description: string
  // Property details
  propertySize?: string
  lotSize?: string
  bedrooms?: int
  bathrooms?: int
  parking?: string
  floors?: int
  yearBuilt?: int
  furnishing?: string
  utilities?: string
  // Booking config (for type=booking)
  bookingMaxDays?: int|null
  bookingOpenTime?: string (e.g., '09:00')
  bookingCloseTime?: string (e.g., '18:00')
  // Computed / stats
  views: int
  inquiries: int
  status: 'active'|'inactive'
  createdAt: datetime
  updatedAt: datetime
}

PropertyMedia {
  id: uuid
  propertyId: uuid
  type: 'image'|'video'
  url: string
  isPrimary: boolean
  createdAt: datetime
}

Amenity {
  id: uuid
  name: string // e.g., Swimming Pool, Garden, Gym
  icon?: string // optional emoji or asset key
}

PropertyAmenity {
  propertyId: uuid
  amenityId: uuid
}
```

### Create Payload (Property)

```
{
  title, type, city, area, price: string (client formatted),
  description,
  amenities: string[],
  conditions: string[],
  proximity: { mainRoad, supermarket, school, hospital },
  propertySize, lotSize, bedrooms, bathrooms, parking, floors, yearBuilt, furnishing, utilities,
  // booking-specific
  bookingMaxDays?, bookingOpenTime?, bookingCloseTime?,
  // media (pre or post creation)
  primaryImage?: file/url, images?: file[]
}
```

## Viewing / Booking Flow (for type=booking)

- POST /properties/:id/viewings
  - Body: `{ preferredDate, preferredTime, notes }`
  - Returns: `{ viewingRequestId, status: 'pending' }`

- GET /viewings/:id (lister or requester)
  - Returns: viewing request

- PATCH /viewings/:id (lister)
  - Body: `{ status: 'accepted'|'declined', message? }`
  - Side effects: send notification to requester

ViewingRequest model:
```
ViewingRequest {
  id: uuid
  propertyId: uuid
  requesterId: uuid (User)
  preferredDate: date
  preferredTime: string
  notes?: string
  status: 'pending'|'accepted'|'declined'
  createdAt: datetime
  updatedAt: datetime
}
```

## Checkout & Orders

- POST /checkout/quote
  - Body (rent/sell): `{ propertyId, plan: 'daily'|'weekly'|'monthly' }`
  - Body (booking): `{ propertyId, startDate, days }` → auto-calc endDate and total
  - Returns: quote `{ lineItems, totals, metadata }`

- POST /orders
  - Body (rent/sell): `{ propertyId, plan, paymentMethod }`
  - Body (booking): `{ propertyId, startDate, days, paymentMethod, purpose? }`
  - Returns: `{ orderId, paymentIntent }`

- GET /orders/:id
- GET /orders?type=rent|sell|booking&status=

Order model:
```
Order {
  id: uuid
  userId: uuid
  propertyId: uuid
  type: 'rent'|'sell'|'booking'
  plan?: 'daily'|'weekly'|'monthly'
  bookingStartDate?: date
  bookingDays?: int
  totalCedi: int (pesewas)
  status: 'pending'|'paid'|'failed'|'cancelled'
  paymentMethod: 'momo'|'bank'|'card'
  createdAt, updatedAt
}
```

## Payments & Installments

- POST /payments/intent
  - Body: `{ orderId, method: 'momo'|'bank'|'card' }`
  - Returns: provider payload (for client confirmation)

- POST /payments/webhook
  - Provider webhook handler (Momo/Bank/Card)

- GET /payments?status=&type=&method=&page=&limit=
  - Returns: list for Payments screen

- GET /installments?propertyId=
  - Returns: installment plan/progress

Models:
```
Payment {
  id: uuid
  orderId: uuid
  userId: uuid
  amountCedi: int
  method: 'momo'|'bank'|'card'
  status: 'completed'|'pending'|'failed'|'scheduled'
  reference?: string
  createdAt
}

Installment {
  id: uuid
  propertyId: uuid
  userId: uuid
  installmentNumber: int
  amountCedi: int
  dueDate: date
  paidDate?: datetime
  status: 'paid'|'pending'|'overdue'
}
```

## Wallet & Transfers (Lister)

- GET /wallet
  - Returns: `{ total, available, pending, sales, rent, booking }`

- GET /wallet/transactions?type=income|expense&category=&status=&page=
  - Returns: wallet transactions

- POST /wallet/transfers
  - Body: `{ amountCedi, destination: 'momo'|'bank'|'card', accountInfo }`
  - Returns: transfer record

Models:
```
WalletBalance { userId, totalCedi, availableCedi, pendingCedi, salesCedi, rentCedi, bookingCedi }

WalletTransaction {
  id, userId, type: 'income'|'expense', category: 'sale'|'rent'|'booking'|'transfer'|'withdrawal',
  amountCedi, description, date, status: 'completed'|'pending'|'failed', paymentMethod?: 'momo'|'bank'|'card', metadata?
}
```

## Lister Profile & Buyers

- GET /listers/:userId/profile
  - Returns: lister public profile (businessName, bio, socials, stats)

- PATCH /listers/:userId/profile (self)
  - Body: `{ bio, website, facebook, instagram, linkedin }`

- GET /listers/:userId/buyers?status=&page=
  - Returns: buyers for lister with properties owned and payment score

- GET /listers/:userId/analytics?tab=overview|sold|rent|booking&range=week|month|year
  - Returns: portfolio analytics (revenue, views, inquiries, occupancy)

Models:
```
ListerProfile { userId, businessName, bio?, website?, facebook?, instagram?, linkedin?, verified: bool }

BuyerSnapshot {
  id, name, email, phone, joinDate, totalProperties, totalInvestedCedi, paymentScore, status,
  properties: [ { id, title, type, purchaseDate, totalAmountCedi, paidAmountCedi, remainingAmountCedi, progressPercentage, nextPaymentDate?, nextPaymentAmountCedi?, paymentSchedule, status } ],
  paymentHistory: [ { id, propertyTitle, amountCedi, date, method, status, type } ]
}
```

## Notifications

- GET /notifications?type=&read=&page=
- PATCH /notifications/:id
  - Body: `{ read: true }`
- POST /notifications/mark-all-read

Model:
```
Notification { id, userId, type: 'payment'|'property'|'system', title, message, status?: 'success'|'warning'|'error'|'info', actionUrl?, read: bool, createdAt }
```

## Settings

- PATCH /users/me/personal-information
  - Body: `{ fullName, gender, dateOfBirth }`

- PATCH /users/me/address
  - Body: `{ streetAddress, city, region, postalCode }`

- GET /users/me/payment-methods
- POST /users/me/payment-methods
- PATCH /users/me/payment-methods/:id (set default, verify)
- DELETE /users/me/payment-methods/:id

- GET /kyc/documents
- POST /kyc/documents (file uploads)
- PATCH /kyc/documents/:id (update/reupload)
- POST /kyc/submit (submit all for review)

KYC Models:
```
KYCDocument { id, userId, name, description, required: bool, status: 'pending'|'uploaded'|'verified'|'rejected', fileUrl?, category: 'identity'|'financial'|'property'|'employment', createdAt, updatedAt }
```

## Search & Browse

- POST /search/properties
  - Body: `{ propertyType, city, minPrice, maxPrice, searchQuery }`
  - Returns: list of properties

## Database Schema (Relational)

Tables (suggested):

- users(id pk, phone, email, full_name, gender, date_of_birth, customer_type, role, business_name, profile_complete, street_address, city, region, postal_code, bio, website, facebook, instagram, linkedin, created_at, updated_at)
- properties(id pk, lister_id fk→users.id, title, type, price_pesewas, city, area, description, property_size, lot_size, bedrooms, bathrooms, parking, floors, year_built, furnishing, utilities, booking_max_days, booking_open_time, booking_close_time, views, inquiries, status, created_at, updated_at)
- property_media(id pk, property_id fk, type, url, is_primary, created_at)
- amenities(id pk, name, icon)
- property_amenities(property_id fk, amenity_id fk)
- viewing_requests(id pk, property_id fk, requester_id fk, preferred_date, preferred_time, notes, status, created_at, updated_at)
- orders(id pk, user_id fk, property_id fk, type, plan, booking_start_date, booking_days, total_pesewas, status, payment_method, created_at, updated_at)
- payments(id pk, order_id fk, user_id fk, amount_pesewas, method, status, reference, created_at)
- installments(id pk, property_id fk, user_id fk, installment_number, amount_pesewas, due_date, paid_date, status)
- wallet_balances(user_id pk fk, total_pesewas, available_pesewas, pending_pesewas, sales_pesewas, rent_pesewas, booking_pesewas)
- wallet_transactions(id pk, user_id fk, type, category, amount_pesewas, description, date, status, payment_method, metadata, created_at)
- notifications(id pk, user_id fk, type, title, message, status, action_url, read, created_at)
- payment_methods(id pk, user_id fk, type, name, details_json, is_default, is_verified, created_at)
- kyc_documents(id pk, user_id fk, name, description, required, status, file_url, category, created_at, updated_at)

Indexes: add composite indexes for frequent queries (properties: type, city, price; orders: user_id, status; payments: user_id, status; viewing_requests: property_id/status; wallet_transactions: user_id/date)

## Security & Rate Limiting

- JWT access/refresh tokens, rotate refresh tokens
- RBAC: lister-only endpoints (create/update property, analytics, buyers)
- Tenant-aware data access (user can only access own resources)
- Rate limit auth endpoints and payment intents
- Audit logs for money movement (wallet transfers)

## Webhooks

- POST /payments/webhook
  - Verify signature, idempotent processing
  - Update Payment, Order status, Wallet balances
  - Enqueue Notifications

## RTK Query Notes

- All list endpoints return `{ data, meta }` for easy pagination
- Mutations return normalized entities (id + full object)
- Use `providesTags`/`invalidatesTags`: `['User','Property','Order','Payment','Wallet','Viewing','Notification']`

## Appendix: Mapping to Screens

- Auth & Onboarding: `/auth/*`, `/users/me`, `/users/me/onboarding`
- Home & Browse: `/properties`, `/search/properties`
- Property Details: `/properties/:id`, `/properties/:id/viewings`
- Create Property (Lister): `/properties`, `/properties/:id/media/*`
- Checkout: `/checkout/quote`, `/orders`, `/payments/intent`
- Payments: `/payments`, `/installments`
- Progress: `/installments`, `/orders`
- Lister Profile: `/listers/:userId/profile`, `/listers/:userId/buyers`, `/listers/:userId/analytics`
- Wallet: `/wallet`, `/wallet/transactions`, `/wallet/transfers`
- Notifications: `/notifications`
- Settings: `/users/me/*`, `/kyc/*`, `/users/me/payment-methods/*`

---

This API spec is intended as the initial contract for backend implementation. As the mobile app evolves, keep this document updated and versioned.

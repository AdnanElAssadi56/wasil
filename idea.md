# PROJECT: LIBYA DELIVERY NETWORK (LDN)
## Prepaid Credit-Based Food & Grocery Delivery Infrastructure for Libya
Name: WASIL (from arabic wordواصل)
---

# 1. EXECUTIVE SUMMARY

Libya Delivery Network (LDN) is a food and grocery delivery platform designed specifically for Libya’s cash-based economy.

Unlike traditional delivery apps that rely on bank cards and centralized settlements, LDN operates using:

- Cash on Delivery (COD) for customers
- Prepaid driver credits purchased from partner supermarkets
- Automated per-delivery credit deduction
- No bank dependency
- No weekly driver settlement cycles

The system removes the need for drivers to physically return to company offices to settle cash and reduces operational overhead.

LDN is structured to:
- Lower delivery fees
- Increase driver earnings share
- Minimize platform overhead
- Scale city-by-city through supermarket partnerships

---

# 2. MARKET CONTEXT (LIBYA)

## 2.1 Economic Conditions

- Low credit card penetration
- Cash-dominant economy
- Weak digital payment infrastructure
- High informal delivery activity
- Fragmented restaurant systems

## 2.2 Current Delivery Model (Typical)

1. Customer orders via WhatsApp or existing app
2. Driver goes to restaurant
3. Driver pays restaurant upfront in cash
4. Driver delivers to customer
5. Customer pays driver (food + delivery fee)
6. Driver later settles delivery share with platform

Problems:
- Cash reconciliation burden
- Office settlement trips
- Fraud risk
- High delivery fees
- Large platform commission cuts

---

# 3. CORE INNOVATION: PREPAID DRIVER CREDIT SYSTEM

Drivers prepay the platform by purchasing digital credits at partner supermarkets.

Example:
- Driver buys a $10 credit voucher (cash payment)
- Voucher activates 10 delivery credits
- Each completed delivery deducts 1 credit
- No post-delivery settlement required

This replaces:
- Weekly reconciliation
- Driver debt cycles
- Cash back-and-forth with company

Credits are:
- Non-transferable
- Assigned to driver account
- Digitally tracked
- Deducted only after confirmed delivery

---

# 4. PLATFORM ROLES

1. Customer
2. Driver
3. Restaurant
4. Supermarket (Credit Distributor)
5. Admin

---

# 5. CUSTOMER APPLICATION

## 5.1 Core Features

- Browse restaurants
- Browse supermarkets (optional expansion)
- Filter by:
  - Distance
  - Delivery fee
  - Rating
  - Estimated time
- Add to cart
- Checkout (Cash on Delivery only)
- Track driver live
- OTP delivery confirmation
- Leave rating

## 5.2 Checkout Flow

1. Customer selects items
2. Sees:
   - Item subtotal
   - Delivery fee (dynamic)
   - Total
3. Confirms address
4. Places order
5. Receives live tracking
6. Provides OTP to driver upon delivery

---

# 6. DRIVER APPLICATION

## 6.1 Dashboard

Driver sees:
- Current credit balance
- Available nearby orders
- Distance estimate
- Estimated earnings
- Dynamic pricing multiplier (if active)

## 6.2 Order Flow

1. Driver accepts order
2. Goes to restaurant
3. Pays restaurant for food
4. Picks up order
5. Delivers to customer
6. Collects full cash:
   - Food cost
   - Delivery fee
7. Enters OTP from customer
8. System deducts 1 credit automatically

No settlement required afterward.

---

## 6.3 Credit Purchase System

Drivers can purchase credits at:

- Partner supermarkets
- Approved retail locations

Process:

1. Driver pays cash at supermarket
2. Supermarket provides voucher code
3. Driver enters voucher code in app
4. Credits added instantly

Credit bundles example:
- 5 deliveries
- 10 deliveries
- 20 deliveries

---

# 7. RESTAURANT PANEL

Restaurants can:

- Upload menu
- Set prices
- Toggle availability
- See incoming orders
- Track preparation status
- View order history
- View performance analytics

Restaurants do not manage driver payments.
Drivers pay restaurants directly in cash.

---

# 8. DELIVERY FEE STRUCTURE

Delivery fee is calculated dynamically using:

- Base fee
- Distance factor
- Time-of-day multiplier
- Demand multiplier (optional)
- Weather factor (optional future feature)

Example formula:

Delivery Fee = Base + (Distance × Rate) × Demand Multiplier

Goal:
- Lower than competitors
- Majority of fee goes to driver
- Small fixed platform margin

---

# 9. REVENUE MODEL

Platform earns from:

1. Credit purchases (margin embedded in bundle pricing)
2. Small commission on delivery fee
3. Featured restaurant promotions
4. Sponsored placement

No reliance on:
- Card processing
- Bank integration
- Driver revenue withholding

---

# 10. SECURITY & FRAUD PREVENTION

## 10.1 Authentication & Authorization

- **Authentication:** JWT-based stateless auth with short-lived access tokens (15 min) and long-lived refresh tokens (30 days) stored in HTTP-only cookies.
- **Role-Based Access Control (RBAC):** Every API endpoint enforces role checks (customer, driver, restaurant, supermarket, admin). Middleware validates JWT claims before any handler runs.
- **Phone-based registration:** Users register with phone number + SMS OTP verification (no email dependency — matches Libyan user behavior).
- **Driver & Restaurant onboarding:** Requires admin approval before accounts become active. Identity documents uploaded and reviewed.

## 10.2 OTP Delivery Confirmation

- Customer receives a **6-digit OTP** upon order dispatch (displayed in-app + sent via SMS).
- OTP is **time-limited (30 minutes)** and **single-use**.
- Driver must enter the OTP to complete delivery.
- **Credit deduction and order completion are wrapped in a single database transaction** — both succeed or both fail. No partial state.
- OTP codes are stored as **bcrypt hashes** in the database — never plain text.

## 10.3 Voucher Code Security

This is a money-equivalent system and requires serious protection:

- **Voucher codes are cryptographically random** — 12-character alphanumeric (62^12 = ~3.2 × 10²¹ combinations).
- **One-time use** — code is invalidated immediately upon redemption.
- **Rate limiting** — max 5 redemption attempts per driver per hour. Lockout after 10 failed attempts in 24 hours.
- **Dual validation** — supermarket must first activate the voucher from their panel before the driver can redeem it. This prevents code generation fraud.
- **Audit trail** — every voucher creation, activation, and redemption is logged with timestamps and actor IDs.

## 10.4 Fraud Controls

- **Geo-validation:** Driver must be within 500m of customer's delivery address to enter OTP.
- **Order time thresholds:** Orders that take abnormally long (>3× estimated time) are flagged for review.
- **Cancellation abuse detection:** Drivers or customers with >20% cancellation rate in 7 days are auto-flagged.
- **Duplicate account detection:** Phone number uniqueness enforced. Device fingerprinting to detect multi-accounting.
- **Driver performance scoring:** Composite score from delivery time, customer ratings, cancellation rate, and acceptance rate. Drivers below threshold are suspended pending review.
- **Impossible travel detection:** Flag if a driver completes deliveries in two distant locations faster than physically possible.

## 10.5 Data Protection

- **In transit:** All communication over HTTPS/TLS 1.3. WebSocket connections over WSS.
- **At rest:** Sensitive fields (phone numbers, OTP hashes, voucher hashes) encrypted at the application level using AES-256 before storage.
- **PII minimization:** Customer addresses are stored separately from profile data and purged 90 days after order completion.

---

# 11. ADMIN DASHBOARD

Admin can:

- Monitor active deliveries in real-time (live map view)
- View credit sales volume and revenue analytics
- Track individual driver credit balances and transaction history
- Freeze/suspend accounts (driver, restaurant, customer, supermarket)
- Adjust delivery pricing rules and dynamic multipliers
- Approve/reject restaurant and supermarket onboarding applications
- Approve/reject driver applications with document verification
- View heatmaps of order demand by zone and time
- Analyze profitability per city/zone
- View system health metrics and error rates
- Manage voucher batches (generate, track, void)
- Handle dispute resolution and refund approvals

---

# 12. SYSTEM ARCHITECTURE

## 12.1 Architecture Overview

LDN uses a **modular monolith** architecture for the MVP — a single deployable backend with well-separated internal modules. This gives the development speed of a monolith with the organizational clarity of microservices, and allows extracting modules into separate services later as scaling demands.

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                             │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │ Customer App │  │  Driver App  │  │   Restaurant Panel /   │ │
│  │ (React Native│  │ (React Native│  │   Admin Dashboard      │ │
│  │    Expo)     │  │    Expo)     │  │   (Next.js)            │ │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬─────────────┘ │
└─────────┼──────────────────┼────────────────────┼───────────────┘
          │                  │                    │
          │ HTTPS / WSS      │ HTTPS / WSS        │ HTTPS
          ▼                  ▼                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API GATEWAY / REVERSE PROXY                │
│                         (Nginx / Caddy)                         │
│              Rate limiting, SSL termination, routing            │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                     BACKEND (Node.js + Express)                 │
│                                                                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────────┐ │
│  │   Auth      │ │   Orders    │ │   Credits   │ │  Pricing  │ │
│  │   Module    │ │   Module    │ │   Module    │ │  Module   │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └───────────┘ │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────────┐ │
│  │ Restaurant  │ │   Driver    │ │  Tracking   │ │  Admin    │ │
│  │   Module    │ │   Module    │ │   Module    │ │  Module   │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └───────────┘ │
│  ┌─────────────┐ ┌─────────────────────────────────────────────┐│
│  │Notification │ │          Socket.IO Server                   ││
│  │   Module    │ │  (Real-time tracking, order updates)        ││
│  └─────────────┘ └─────────────────────────────────────────────┘│
└──────┬──────────────────┬───────────────────┬───────────────────┘
       │                  │                   │
       ▼                  ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌──────────────┐
│ PostgreSQL  │    │    Redis    │    │   External   │
│  (Primary   │    │  (Cache,    │    │   Services   │
│   Data)     │    │  Sessions,  │    │  - SMS (OTP) │
│             │    │  Pub/Sub,   │    │  - Maps API  │
│             │    │  Rate Limit)│    │  - Push Notif│
└─────────────┘    └─────────────┘    └──────────────┘
```

## 12.2 Tech Stack (with Justifications)

### Frontend — Mobile Apps

| Choice | Justification |
|---|---|
| **React Native (Expo)** for Customer & Driver apps | Single codebase for iOS + Android. Expo provides OTA updates (critical — avoids app store delays in Libya). Built-in support for location, push notifications, offline storage. |
| **TypeScript** | Type safety across the entire stack. Catches bugs at compile time. |

### Frontend — Web

| Choice | Justification |
|---|---|
| **Next.js** for Restaurant Panel & Admin Dashboard | SSR for fast initial load. API routes for lightweight BFF (Backend-for-Frontend) pattern. Built-in auth patterns. Same language as mobile apps. |

### Backend

| Choice | Justification |
|---|---|
| **Node.js + Express** | Unified TypeScript stack (same language as frontends = one team can work across everything). Excellent real-time support with Socket.IO. Non-blocking I/O ideal for delivery tracking with many concurrent connections. |
| **Socket.IO** (not raw WebSocket) | Auto-reconnection, fallback to long-polling (critical for unstable Libyan networks), room-based broadcasting, built-in heartbeat. |
| **Prisma ORM** | Type-safe database queries. Auto-generated TypeScript types from schema. Easy migrations. |

### Database & Cache

| Choice | Justification |
|---|---|
| **PostgreSQL** | ACID transactions (critical for credit deduction atomicity). PostGIS extension for geospatial queries (find nearby restaurants/drivers). Proven at scale. |
| **Redis** | In-memory cache for hot data (driver locations, active sessions). Pub/Sub for real-time event distribution across server instances. Rate limiting storage. Sorted sets for driver proximity queries. |

### Mapping

| Choice | Justification |
|---|---|
| **OpenStreetMap + Leaflet** (primary) | Free, no API key costs, better coverage in Libya than Google Maps, works offline with downloaded tiles. |
| **OSRM (Open Source Routing Machine)** | Self-hosted routing engine for distance/time calculations. No per-request cost. Can be tuned for Libyan road conditions. |

### Infrastructure

| Choice | Justification |
|---|---|
| **Docker + Docker Compose** | Consistent dev/prod environments. Easy deployment. Single-command spin-up. |
| **Nginx** (reverse proxy) | SSL termination, rate limiting, static file serving, WebSocket proxy. |
| **Cloud VPS** (Hetzner or DigitalOcean) | Low cost, good performance, simple. No need for complex cloud services at MVP stage. |

## 12.3 Real-Time Communication Design

Socket.IO handles three real-time channels:

### Channel 1: Driver Location Tracking
```
Driver App → (every 5 sec) → Server → Redis GEO SET → Server → Customer App
```
- Driver app sends GPS coordinates every 5 seconds while on active delivery.
- Server stores latest position in Redis (not PostgreSQL — too many writes).
- Customer app subscribes to their order's tracking room and receives location updates.
- Stale locations (>30 sec old) are marked as "last known position."

### Channel 2: Order Status Updates
```
System Event → Server → Socket.IO Room → All Subscribed Clients
```
- Each order has a Socket.IO room: `order:{orderId}`
- Customer, driver, and restaurant all join relevant order rooms.
- Status transitions (accepted, picked_up, en_route, delivered) are broadcast to all room members.

### Channel 3: New Order Dispatch
```
New Order → Server → Find eligible drivers → Socket.IO emit to each
```
- When a customer places an order, server finds drivers within the delivery zone who have credits.
- Order is broadcast to eligible drivers, first to accept wins (see concurrency section).

## 12.4 Caching Strategy

| Data | Cache Location | TTL | Invalidation |
|---|---|---|---|
| Restaurant menus | Redis | 5 min | On menu update |
| Driver locations | Redis GEO SET | 30 sec | Overwritten on each update |
| Delivery zones | Redis | 1 hour | On admin change |
| Dynamic pricing rules | Redis | 10 min | On admin change |
| Session/refresh tokens | Redis | 30 days | On logout/revoke |
| Rate limit counters | Redis | Sliding window | Auto-expire |

## 12.5 Offline Handling (Critical for Libya)

Unreliable internet is expected. The system must degrade gracefully:

| Scenario | Handling |
|---|---|
| **Customer loses connection while ordering** | Cart is persisted locally (AsyncStorage). Order is retried automatically when connection returns. |
| **Driver loses connection mid-delivery** | Last known GPS is shown to customer with timestamp. Driver app queues OTP confirmation locally and syncs when online. Order is NOT cancelled — a timeout warning is shown to admin after 15 min of no driver signal. |
| **Restaurant loses connection** | Orders are queued server-side. Restaurant receives pending orders as a batch when reconnected. SMS fallback for new order notification. |
| **Customer can't receive OTP via SMS** | OTP is also displayed in-app (push notification). If fully offline, driver can call admin hotline for manual confirmation. |

Mobile apps use **optimistic UI updates** with background sync queues for all write operations.

---

# 13. DATABASE DESIGN

## 13.1 Entity Relationship Overview

```
users ──────┬──── 1:1 ──── drivers
            ├──── 1:1 ──── restaurant_owners
            └──── 1:1 ──── supermarket_operators

restaurants ──── 1:N ──── menu_categories ──── 1:N ──── menu_items

orders ──────┬──── N:1 ──── users (customer)
             ├──── N:1 ──── drivers
             ├──── N:1 ──── restaurants
             ├──── 1:N ──── order_items ──── N:1 ──── menu_items
             └──── 1:1 ──── otp_tokens

drivers ──── 1:N ──── credit_transactions
drivers ──── 1:1 ──── driver_credits (balance)

supermarkets ──── 1:N ──── vouchers ──── 1:1 ──── credit_transactions

delivery_zones ──── N:N ──── restaurants
delivery_zones ──── N:N ──── drivers

dynamic_pricing_rules ──── N:1 ──── delivery_zones
```

## 13.2 Core Tables with Key Fields

### users
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| phone | VARCHAR(15) | Unique, encrypted at rest |
| phone_verified | BOOLEAN | Must be true to use platform |
| role | ENUM | customer, driver, restaurant, supermarket, admin |
| full_name | VARCHAR(100) | |
| status | ENUM | pending, active, suspended, banned |
| created_at | TIMESTAMP | |
| last_active_at | TIMESTAMP | For dormant account detection |

### drivers
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | FK → users |
| vehicle_type | ENUM | motorcycle, car, bicycle |
| license_number | VARCHAR(50) | Encrypted |
| id_document_url | VARCHAR | Stored in private bucket |
| approval_status | ENUM | pending, approved, rejected |
| performance_score | DECIMAL(3,2) | 0.00 — 5.00, rolling 30-day average |
| is_online | BOOLEAN | Currently accepting orders |
| current_lat | DECIMAL(10,7) | Last known latitude (also stored in Redis) |
| current_lng | DECIMAL(10,7) | Last known longitude |
| active_zone_id | UUID | FK → delivery_zones |

### driver_credits
| Field | Type | Notes |
|---|---|---|
| driver_id | UUID | FK → drivers, unique |
| balance | INTEGER | Current available delivery credits |
| total_purchased | INTEGER | Lifetime credits purchased |
| total_consumed | INTEGER | Lifetime credits used |
| updated_at | TIMESTAMP | Optimistic locking via version counter |
| version | INTEGER | For optimistic concurrency control |

### restaurants
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| owner_id | UUID | FK → users |
| name | VARCHAR(100) | |
| description | TEXT | |
| address | TEXT | |
| lat | DECIMAL(10,7) | |
| lng | DECIMAL(10,7) | |
| is_open | BOOLEAN | Manual toggle by restaurant |
| auto_close_time | TIME | Auto-close at this time daily |
| avg_prep_time_min | INTEGER | Updated rolling average |
| rating | DECIMAL(3,2) | Rolling average |
| total_orders | INTEGER | Denormalized counter |
| approval_status | ENUM | pending, approved, rejected |

### menu_categories
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| restaurant_id | UUID | FK → restaurants |
| name | VARCHAR(50) | e.g., "Appetizers", "Drinks" |
| display_order | INTEGER | Sorting |

### menu_items
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| category_id | UUID | FK → menu_categories |
| name | VARCHAR(100) | |
| description | TEXT | |
| price | DECIMAL(10,2) | In LYD (Libyan Dinar) |
| image_url | VARCHAR | |
| is_available | BOOLEAN | Toggle per item |
| prep_time_min | INTEGER | Estimated prep time |

### orders
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| customer_id | UUID | FK → users |
| driver_id | UUID | FK → drivers (null until accepted) |
| restaurant_id | UUID | FK → restaurants |
| status | ENUM | See state machine below |
| subtotal | DECIMAL(10,2) | Sum of items |
| delivery_fee | DECIMAL(10,2) | Calculated at order time |
| total | DECIMAL(10,2) | subtotal + delivery_fee |
| delivery_address | TEXT | Encrypted |
| delivery_lat | DECIMAL(10,7) | |
| delivery_lng | DECIMAL(10,7) | |
| estimated_delivery_min | INTEGER | |
| created_at | TIMESTAMP | |
| accepted_at | TIMESTAMP | |
| picked_up_at | TIMESTAMP | |
| delivered_at | TIMESTAMP | |
| cancelled_at | TIMESTAMP | |
| cancellation_reason | TEXT | |
| cancelled_by | ENUM | customer, driver, restaurant, admin, system |

### order_items
| Field | Type | Notes |
|---|---|---|
| id | UUID | |
| order_id | UUID | FK → orders |
| menu_item_id | UUID | FK → menu_items |
| quantity | INTEGER | |
| unit_price | DECIMAL(10,2) | Price at time of order (snapshot) |
| special_instructions | TEXT | |

### vouchers
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| code_hash | VARCHAR(60) | bcrypt hash of voucher code |
| code_prefix | VARCHAR(4) | First 4 chars for lookup (indexed) |
| supermarket_id | UUID | FK → supermarkets |
| credit_amount | INTEGER | Number of delivery credits |
| price_paid | DECIMAL(10,2) | Cash amount paid |
| status | ENUM | generated, activated, redeemed, voided, expired |
| generated_at | TIMESTAMP | |
| activated_at | TIMESTAMP | When supermarket activates |
| redeemed_at | TIMESTAMP | When driver uses it |
| redeemed_by | UUID | FK → drivers |
| expires_at | TIMESTAMP | 90 days after generation |

### credit_transactions
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| driver_id | UUID | FK → drivers |
| type | ENUM | purchase, deduction, refund, admin_adjustment |
| amount | INTEGER | Positive for purchase/refund, negative for deduction |
| balance_after | INTEGER | Balance snapshot after this transaction |
| order_id | UUID | FK → orders (for deductions) |
| voucher_id | UUID | FK → vouchers (for purchases) |
| notes | TEXT | For admin adjustments |
| created_at | TIMESTAMP | |

### otp_tokens
| Field | Type | Notes |
|---|---|---|
| id | UUID | |
| order_id | UUID | FK → orders, unique |
| code_hash | VARCHAR(60) | bcrypt hash |
| attempts | INTEGER | Max 5 before lockout |
| expires_at | TIMESTAMP | 30 min from creation |
| verified_at | TIMESTAMP | Null until used |

### delivery_zones
| Field | Type | Notes |
|---|---|---|
| id | UUID | |
| city | VARCHAR(50) | |
| name | VARCHAR(100) | e.g., "Tripoli Central" |
| polygon | GEOMETRY | PostGIS polygon defining zone boundary |
| is_active | BOOLEAN | |
| base_delivery_fee | DECIMAL(10,2) | Zone-specific base fee |

### dynamic_pricing_rules
| Field | Type | Notes |
|---|---|---|
| id | UUID | |
| zone_id | UUID | FK → delivery_zones |
| rule_type | ENUM | time_of_day, demand_surge, weather |
| multiplier | DECIMAL(3,2) | e.g., 1.50 = 50% increase |
| conditions | JSONB | Rule-specific parameters |
| is_active | BOOLEAN | |
| priority | INTEGER | Higher priority rules override lower |

## 13.3 Order State Machine

```
                    ┌─────────────────────────────────────────┐
                    │          CANCELLATION (from any         │
                    │          pre-delivery state)            │
                    └─────────────────────────────────────────┘
                                      │
    ┌──────────┐    ┌──────────┐    ┌─┴────────┐    ┌──────────┐    ┌──────────┐
    │ PENDING  │───▸│ ACCEPTED │───▸│PREPARING │───▸│ READY    │───▸│PICKED_UP │
    │          │    │          │    │          │    │          │    │          │
    └──────────┘    └──────────┘    └──────────┘    └──────────┘    └─────┬────┘
         │                                                               │
         │ (no driver                                                    ▼
         │  in 5 min)                                             ┌──────────┐
         ▼                                                        │EN_ROUTE  │
    ┌──────────┐                                                  │          │
    │ EXPIRED  │                                                  └─────┬────┘
    │          │                                                        │
    └──────────┘                                                        ▼
                                                                  ┌──────────┐
                    ┌──────────┐                                   │DELIVERED │
                    │CANCELLED │◂─── (can happen before PICKED_UP) │(OTP done)│
                    │          │                                   └─────┬────┘
                    └──────────┘                                        │
                                                                        ▼
                                                                  ┌──────────┐
                                                                  │COMPLETED │
                                                                  │(rated)   │
                                                                  └──────────┘
```

**State transition rules:**
- `PENDING → ACCEPTED`: Driver accepts order. Order is locked to that driver.
- `ACCEPTED → PREPARING`: Restaurant confirms they started preparing.
- `PREPARING → READY`: Restaurant marks food as ready for pickup.
- `READY → PICKED_UP`: Driver confirms pickup at restaurant.
- `PICKED_UP → EN_ROUTE`: Automatic when driver leaves restaurant geo-fence.
- `EN_ROUTE → DELIVERED`: Driver enters valid OTP. Credit deducted atomically.
- `DELIVERED → COMPLETED`: Customer submits rating (or auto-completes after 24 hours).
- `PENDING → EXPIRED`: No driver accepts within 5 minutes. Customer is notified to retry.
- `Any pre-PICKED_UP → CANCELLED`: Can be cancelled by customer, driver, restaurant, or admin with reason.

**Post-PICKED_UP cancellation:** Not allowed through normal flow. Requires admin intervention (dispute resolution). Driver has already paid restaurant.

## 13.4 Credit State Machine

```
    ┌───────────┐     ┌───────────┐     ┌───────────┐
    │ GENERATED │────▸│ ACTIVATED │────▸│ REDEEMED  │
    │(in system)│     │(by market)│     │(by driver)│
    └───────────┘     └───────────┘     └───────────┘
         │                 │
         ▼                 ▼
    ┌───────────┐     ┌───────────┐
    │  EXPIRED  │     │  VOIDED   │
    │(90 days)  │     │(by admin) │
    └───────────┘     └───────────┘
```

## 13.5 Indexing Strategy

| Index | Table | Purpose |
|---|---|---|
| `idx_orders_status_zone` | orders | Fast lookup of pending orders by zone |
| `idx_orders_customer` | orders | Customer order history |
| `idx_orders_driver` | orders | Driver order history |
| `idx_drivers_location` | drivers | PostGIS spatial index for nearby driver queries |
| `idx_restaurants_location` | restaurants | PostGIS spatial index for nearby restaurant queries |
| `idx_vouchers_prefix` | vouchers | Fast voucher lookup by code prefix |
| `idx_credit_tx_driver` | credit_transactions | Driver transaction history |
| `idx_menu_items_category` | menu_items | Menu browsing |
| `idx_delivery_zones_polygon` | delivery_zones | Point-in-polygon queries (GiST index) |

---

# 14. CONCURRENCY & ATOMICITY

## 14.1 Order Acceptance Race Condition

**Problem:** Multiple drivers see the same order and tap "Accept" simultaneously.

**Solution:** Optimistic locking with database-level atomic update:

```sql
UPDATE orders
SET driver_id = :driverId, status = 'ACCEPTED', accepted_at = NOW()
WHERE id = :orderId AND status = 'PENDING' AND driver_id IS NULL;
-- If affected rows = 0, another driver already accepted it.
```

Only the first driver's UPDATE succeeds. All others get "order already taken" response. No application-level locking needed.

## 14.2 Credit Deduction Atomicity

**Problem:** OTP validation and credit deduction must both succeed, or neither should.

**Solution:** Single database transaction with optimistic concurrency control:

```sql
BEGIN;
  -- Verify OTP
  UPDATE otp_tokens SET verified_at = NOW()
  WHERE order_id = :orderId AND code_hash = :hash AND verified_at IS NULL AND expires_at > NOW();

  -- Deduct credit (with version check for optimistic locking)
  UPDATE driver_credits SET balance = balance - 1, version = version + 1
  WHERE driver_id = :driverId AND balance >= 1 AND version = :expectedVersion;

  -- Update order status
  UPDATE orders SET status = 'DELIVERED', delivered_at = NOW()
  WHERE id = :orderId;

  -- Insert credit transaction record
  INSERT INTO credit_transactions (driver_id, type, amount, balance_after, order_id)
  VALUES (:driverId, 'deduction', -1, (SELECT balance FROM driver_credits WHERE driver_id = :driverId), :orderId);
COMMIT;
```

If any step fails, entire transaction rolls back. Driver and customer see appropriate error and can retry.

## 14.3 Zero-Credit Guard

- Drivers with 0 credits cannot accept new orders.
- This is enforced at **two levels:**
  1. **API level:** Order acceptance endpoint checks credit balance before processing.
  2. **Database level:** CHECK constraint `balance >= 0` on `driver_credits` table.
- Drivers with low credits (≤3) receive push notification reminders to purchase more.

---

# 15. NOTIFICATION SYSTEM

| Event | Customer | Driver | Restaurant |
|---|---|---|---|
| New order placed | ✓ (confirmation) | ✓ (if eligible) | ✓ (new order) |
| Order accepted by driver | ✓ (driver info) | — | ✓ (driver ETA) |
| Food ready | — | ✓ (go to restaurant) | — |
| Driver picked up | ✓ (en route) | — | — |
| OTP for delivery | ✓ (OTP code) | — | — |
| Order delivered | ✓ (rate prompt) | ✓ (earnings summary) | ✓ (order complete) |
| Order cancelled | ✓ (reason) | ✓ (reason) | ✓ (reason) |
| Low credits | — | ✓ (balance warning) | — |
| Driver approaching | ✓ (1 min away) | — | — |

**Notification channels (priority order):**
1. **In-app real-time** (Socket.IO) — primary
2. **Push notification** (Firebase Cloud Messaging) — when app is backgrounded
3. **SMS** (Twilio or local provider) — critical only: OTP, order confirmation. Fallback when app is unreachable.

---

# 16. API DESIGN

## 16.1 API Conventions

- **RESTful** endpoints with consistent naming: `/api/v1/{resource}`
- **Versioned** via URL path (`/api/v1/`, `/api/v2/`) — essential for mobile apps where users update at different times.
- **Standard response format:**
```json
{
  "success": true,
  "data": { ... },
  "error": null,
  "meta": { "page": 1, "total": 42 }
}
```
- **Pagination:** Cursor-based for feeds (orders, transactions), offset-based for admin tables.
- **Rate limiting:** Per-endpoint limits. Stricter on auth and voucher endpoints.

## 16.2 Core API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/send-otp` | Send SMS OTP to phone number |
| POST | `/api/v1/auth/verify-otp` | Verify OTP and return JWT tokens |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| POST | `/api/v1/auth/logout` | Invalidate refresh token |

### Customer
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/restaurants` | List nearby restaurants (with filters) |
| GET | `/api/v1/restaurants/:id/menu` | Get restaurant menu |
| POST | `/api/v1/orders` | Place new order |
| GET | `/api/v1/orders/:id` | Get order details + status |
| GET | `/api/v1/orders/:id/track` | Get driver live location |
| POST | `/api/v1/orders/:id/rate` | Rate completed order |
| GET | `/api/v1/orders` | Order history |

### Driver
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/driver/orders/available` | List available orders nearby |
| POST | `/api/v1/driver/orders/:id/accept` | Accept an order |
| POST | `/api/v1/driver/orders/:id/pickup` | Confirm pickup |
| POST | `/api/v1/driver/orders/:id/deliver` | Submit OTP + complete delivery |
| PUT | `/api/v1/driver/location` | Update current location |
| GET | `/api/v1/driver/credits` | Get credit balance + history |
| POST | `/api/v1/driver/credits/redeem` | Redeem voucher code |
| PUT | `/api/v1/driver/status` | Toggle online/offline |

### Restaurant
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/restaurant/orders` | View incoming/active orders |
| PUT | `/api/v1/restaurant/orders/:id/status` | Update order status (preparing/ready) |
| CRUD | `/api/v1/restaurant/menu/*` | Manage menu categories and items |
| PUT | `/api/v1/restaurant/availability` | Toggle open/closed |

### Admin
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/admin/dashboard` | Aggregated stats |
| GET | `/api/v1/admin/orders` | All orders with filters |
| GET | `/api/v1/admin/drivers` | All drivers with filters |
| POST | `/api/v1/admin/vouchers/generate` | Generate voucher batch |
| PUT | `/api/v1/admin/users/:id/status` | Suspend/activate accounts |
| GET | `/api/v1/admin/analytics/*` | Revenue, demand, zone analytics |

---

# 17. MONITORING & OBSERVABILITY

| Layer | Tool | Purpose |
|---|---|---|
| **Application logging** | Pino (structured JSON logs) | Request/response logging, error tracking, audit trail |
| **Error tracking** | Sentry (free tier) | Real-time error alerts, stack traces, user context |
| **Uptime monitoring** | UptimeRobot or Better Uptime (free tier) | Endpoint health checks, downtime alerts |
| **Metrics** | Prometheus + Grafana (self-hosted) | Request latency, order volume, credit consumption rate, active drivers |
| **Database** | pg_stat_statements | Slow query detection, query optimization |

**Key metrics to track:**
- Orders per hour (by zone)
- Average delivery time (by zone)
- Driver acceptance rate
- Credit purchase velocity
- API error rate (target: <0.1%)
- P95 API latency (target: <500ms)
- Active WebSocket connections
- SMS delivery rate

---

# 18. OPERATIONAL ADVANTAGE

Compared to traditional model:

- No office settlement — drivers never need to visit company offices
- Reduced admin staff — automated credit tracking replaces manual reconciliation
- Lower operational overhead — no cash handling infrastructure
- Lower delivery fee possible — less overhead = lower prices for customers
- Higher driver take-home percentage — drivers keep most of the delivery fee
- Faster scalability — onboard new city = add delivery zone + partner supermarket
- Real-time visibility — admin dashboard shows live system state

---

# 19. PHASE 1 DEPLOYMENT STRATEGY

City-by-city rollout.

### Pilot Configuration
- 10 restaurants
- 20 drivers
- 1 supermarket partner
- Single delivery zone (e.g., Tripoli Central)

### Pilot Duration
- 4 weeks minimum before scaling

### Success Metrics
| Metric | Target |
|---|---|
| Average delivery time | < 45 min |
| Credit consumption rate | > 80% of purchased credits used within 14 days |
| Driver retention (30-day) | > 70% |
| Customer repeat rate (30 day) | > 40% |
| System uptime | > 99.5% |
| Order completion rate | > 90% |

### Scale Decision
Scale to next city only when pilot city achieves targets for 2 consecutive weeks.

---

# 20. RISKS & MITIGATION

| Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|
| Driver resistance to prepaid system | High | Medium | Offer first 5 credits free. Show earnings comparison vs competitors. Allow small bundle purchases (5 credits). |
| Voucher code fraud/leakage | Critical | Low | Cryptographic codes, dual activation, rate limiting, audit trail. Void suspicious batches. |
| Restaurant coordination delays | Medium | High | SMS fallback notifications. Dedicated onboarding support. Simple restaurant panel. |
| Price wars with competitors | High | Medium | Lean cost structure allows lower prices sustainably. Focus on driver loyalty (higher take-home). |
| Unreliable internet | High | High | Offline-first mobile design. SMS fallbacks. Graceful degradation at every layer. |
| Driver safety concerns | High | Low | Anonymous customer addresses until delivery accepted. Emergency button in driver app. |
| Supermarket partner churn | Medium | Low | Simple commission structure. Low operational burden for partners. Multiple partners per zone. |

---

# 21. LONG TERM EXPANSION

### Phase 2 — Product Expansion
- Grocery delivery (from partner supermarkets)
- Pharmacy delivery
- Scheduled/recurring orders

### Phase 3 — Platform Growth
- Parcel delivery (P2P)
- B2B restaurant supply logistics
- Multi-restaurant orders (order from 2+ restaurants in one delivery)

### Phase 4 — Financial Evolution
- In-app digital wallet (when Libyan digital payment infrastructure matures)
- Driver microloans (credit advances based on performance history)
- Restaurant analytics premium tier

---

END OF DOCUMENT

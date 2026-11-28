# Cup Theory — User Flow Documentation

## Application Entry

```mermaid
flowchart TD
    A["User visits Cup Theory"] --> B{"Authenticated?"}
    B -->|No| C["Redirect to Login"]
    B -->|Yes| D["Load Home Dashboard"]
    C --> E["Login Page"]
    E --> F{"Has account?"}
    F -->|Yes| G["Enter credentials"]
    F -->|No| H["Go to Register"]
    H --> I["Fill registration form"]
    I --> J["Submit registration"]
    J --> K["Auto-login"]
    K --> D
    G --> L["Submit login"]
    L --> D
```

## Registration Flow
1. User navigates to /register
2. Fills in: Name, Email, Phone, Password, Confirm Password
3. Frontend validates with Zod (email format, password strength, matching passwords)
4. POST /api/auth/register
5. Server validates, checks email uniqueness, hashes password
6. Creates Customer record in SQLite
7. Returns JWT in httpOnly cookie
8. Redirect to Home

## Login Flow
1. User navigates to /login
2. Enters email and password
3. Frontend validates format
4. POST /api/auth/login
5. Server finds customer by email, verifies password hash
6. Returns JWT in httpOnly cookie
7. Redirect to Home (or previous intended page)

## Home Navigation

```mermaid
flowchart TD
    H["Home Dashboard"] --> H1["View Hero Banner"]
    H --> H2["Browse Best Sellers"]
    H --> H3["View Offers & Combos"]
    H2 --> H4["Click Add to Cart"]
    H3 --> H5["Click Add to Cart"]
    H4 --> H6["Item added, toast shown"]
    H5 --> H6
    H --> H7["Click Explore Menu button"]
    H7 --> M["Explore Menu Page"]
```

## Menu Browsing Flow

```mermaid
flowchart TD
    M["Explore Menu"] --> M1["View all products"]
    M --> M2["Search by name/description"]
    M --> M3["Filter by category"]
    M2 --> M4["See filtered results"]
    M3 --> M4
    M4 --> M5{"Products found?"}
    M5 -->|Yes| M6["Browse product cards"]
    M5 -->|No| M7["Show empty state"]
    M6 --> M8["Click Add to Cart"]
    M8 --> M9["POST /api/cart/items"]
    M9 --> M10["Toast: Added to cart"]
```

## Cart Management Flow

```mermaid
flowchart TD
    C["My Cart"] --> C1{"Cart empty?"}
    C1 -->|Yes| C2["Show empty state + Continue Shopping button"]
    C1 -->|No| C3["Display cart items"]
    C3 --> C4["Increase quantity"]
    C3 --> C5["Decrease quantity"]
    C3 --> C6["Remove item"]
    C4 --> C7["PATCH /api/cart/items/:id"]
    C5 --> C8{"Quantity = 0?"}
    C8 -->|Yes| C9["DELETE /api/cart/items/:id"]
    C8 -->|No| C7
    C6 --> C9
    C7 --> C10["Recalculate totals"]
    C9 --> C10
    C3 --> C11["Click Proceed to Checkout"]
    C11 --> CH["Checkout Page"]
```

## Checkout Flow

```mermaid
flowchart TD
    CH["Checkout"] --> CH1["Review order summary"]
    CH --> CH2["Fill customer details"]
    CH --> CH3["Select order type (dine-in/takeaway)"]
    CH --> CH4["Select payment method"]
    CH2 --> CH5["Validate all fields"]
    CH5 --> CH6["Click Place Order"]
    CH6 --> CH7["POST /api/orders"]
    CH7 --> CH8["Server: validate, fetch prices, calculate total"]
    CH8 --> CH9["Server: create order + items in transaction"]
    CH9 --> CH10["Server: clear cart"]
    CH10 --> CH11["Return order details"]
    CH11 --> CH12["Show Order Confirmation"]
    CH12 --> CH13["Navigate to Order Details"]
```

## Order Tracking Flow
1. User navigates to My Orders
2. GET /api/orders (filtered by customer)
3. Current Orders tab: Pending, Confirmed, Preparing, Ready
4. Previous Orders tab: Completed, Cancelled
5. Click on order → View Order Details page
6. Order Details shows: Order ID, items, quantities, prices, status, date

## Reorder Flow
1. User views a previous order
2. Clicks "Reorder" button
3. POST /api/orders/:id/reorder
4. Server checks product availability and current prices
5. Available items added to cart
6. User redirected to cart
7. Toast notification about any unavailable items

## Profile Management Flow

```mermaid
flowchart TD
    P["My Profile"] --> P1["View profile info"]
    P1 --> P2["Click Edit Profile"]
    P2 --> P3["Update name/phone"]
    P3 --> P4["PATCH /api/profile"]
    P4 --> P5["Toast: Profile updated"]
    P1 --> P6["Click Change Password"]
    P6 --> P7["Enter current + new password"]
    P7 --> P8["PATCH /api/profile/password"]
    P8 --> P9["Toast: Password changed"]
    P1 --> P10["Click Logout"]
    P10 --> P11["POST /api/auth/logout"]
    P11 --> P12["Clear auth state"]
    P12 --> P13["Redirect to Login"]
```

## Logout Flow
1. User clicks Logout (profile page or sidebar)
2. POST /api/auth/logout
3. Server clears httpOnly cookie
4. Frontend clears Zustand auth state
5. Redirect to Login page
6. Protected routes no longer accessible

## Search Flow
1. User types in search bar (header or explore menu)
2. Debounced search query sent to GET /api/products?search=query
3. Server searches product names and descriptions (case-insensitive)
4. Results displayed in product grid
5. Empty state shown if no results
6. Clear search restores full listing

## Category Filtering
1. User clicks a category tab/button on Explore Menu
2. GET /api/products?category=slug
3. Products filtered to selected category
4. "All" option shows all products
5. Can combine with search

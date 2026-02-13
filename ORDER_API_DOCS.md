# Order API Documentation

## 📦 Order Management System

The Order module handles the complete order lifecycle with:
- **Stock management** - Automatic inventory tracking
- **Transaction safety** - MongoDB transactions for data consistency
- **Price security** - Prices fetched from database, not client
- **Order history** - Track all user orders
- **Admin controls** - Full order management for administrators

---

## 🛒 Order Endpoints

### Base URL
```
http://localhost:5000/api/orders
```

---

## 👤 User Endpoints

### 1. Create Order (Protected)
**POST** `/api/orders`

**Headers:**
```
Authorization: Bearer <user_token>
```

**Request Body:**
```json
{
  "items": [
    {
      "bookId": "507f1f77bcf86cd799439011",
      "quantity": 2
    },
    {
      "bookId": "507f1f77bcf86cd799439012",
      "quantity": 1
    }
  ]
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "user": {
      "_id": "507f1f77bcf86cd799439015",
      "username": "user",
      "email": "user@bookstore.com",
      "fullName": "Regular User"
    },
    "items": [
      {
        "book": {
          "_id": "507f1f77bcf86cd799439011",
          "title": "Harry Potter",
          "author": "J.K. Rowling",
          "image": "https://example.com/image.jpg"
        },
        "quantity": 2,
        "price": 29.99
      }
    ],
    "totalAmount": 79.97,
    "status": "Processing",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**

**400 - Insufficient Stock:**
```json
{
  "success": false,
  "message": "Insufficient stock for 'Harry Potter'. Available: 5, Requested: 10"
}
```

**404 - Book Not Found:**
```json
{
  "success": false,
  "message": "Book not found: 507f1f77bcf86cd799439011"
}
```

---

### 2. Get My Orders (Protected)
**GET** `/api/orders/my-orders`

**Headers:**
```
Authorization: Bearer <user_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "items": [
        {
          "book": {
            "title": "Harry Potter",
            "author": "J.K. Rowling",
            "image": "https://example.com/image.jpg",
            "price": 29.99
          },
          "quantity": 2,
          "price": 29.99
        }
      ],
      "totalAmount": 59.98,
      "status": "Processing",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Order by ID (Protected)
**GET** `/api/orders/:id`

**Headers:**
```
Authorization: Bearer <user_token>
```

**Authorization:**
- Users can only view their own orders
- Admins can view all orders

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "user": { ... },
    "items": [ ... ],
    "totalAmount": 59.98,
    "status": "Processing"
  }
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Not authorized to view this order"
}
```

---

## 👨‍💼 Admin Endpoints

### 4. Get All Orders (Admin Only)
**GET** `/api/orders/admin/all`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Query Parameters:**
- `status` - Filter by status: 'Processing', 'Shipping', 'Delivered', 'Cancelled'
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sortBy` - Sort field (default: 'createdAt')
- `order` - Sort order: 'asc' or 'desc' (default: 'desc')

**Examples:**
```
# Get all orders
GET /api/orders/admin/all

# Filter by status
GET /api/orders/admin/all?status=Processing

# Pagination
GET /api/orders/admin/all?page=2&limit=20

# Sort by amount
GET /api/orders/admin/all?sortBy=totalAmount&order=desc
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 10,
  "total": 50,
  "page": 1,
  "pages": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "user": {
        "_id": "507f1f77bcf86cd799439015",
        "username": "user",
        "email": "user@bookstore.com",
        "fullName": "Regular User"
      },
      "items": [ ... ],
      "totalAmount": 59.98,
      "status": "Processing",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### 5. Update Order Status (Admin Only)
**PUT** `/api/orders/:id/status`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "status": "Shipping"
}
```

**Valid Status Values:**
- `Processing` - Order is being prepared
- `Shipping` - Order is being shipped
- `Delivered` - Order has been delivered
- `Cancelled` - Order has been cancelled

**Success Response (200):**
```json
{
  "success": true,
  "message": "Order status updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "status": "Shipping",
    ...
  }
}
```

**Special Behavior - Cancelling Orders:**
When an order is cancelled, the system automatically:
1. Restores the stock for all items in the order
2. Updates the order status to 'Cancelled'
3. Uses MongoDB transactions to ensure data consistency

---

### 6. Get Order Statistics (Admin Only)
**GET** `/api/orders/admin/stats`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "revenue": {
      "totalRevenue": 12500.50,
      "totalOrders": 150
    },
    "byStatus": [
      { "_id": "Processing", "count": 25 },
      { "_id": "Shipping", "count": 40 },
      { "_id": "Delivered", "count": 80 },
      { "_id": "Cancelled", "count": 5 }
    ]
  }
}
```

---

## 🔒 Order Creation Flow

### Step-by-Step Process:

1. **Validate Input**
   - Check items array exists and not empty
   - Validate each item has bookId and quantity

2. **Start Transaction**
   - Use MongoDB session for atomicity
   - All operations succeed or all fail together

3. **Process Each Item**
   - Fetch book from database (get real price)
   - Check stock availability
   - Throw error if insufficient stock
   - Deduct stock from inventory
   - Calculate item total

4. **Create Order**
   - Save order with user, items, and total
   - Store price at time of order (price snapshot)

5. **Commit Transaction**
   - If all steps succeed, commit changes
   - If any step fails, rollback everything

6. **Return Response**
   - Populate user and book details
   - Return complete order information

---

## 🛡️ Security Features

### ✅ Price Security
Prices are **always fetched from the database**, never trusted from client:
```javascript
// BAD: Using price from client
const itemTotal = item.price * item.quantity; // ❌ INSECURE

// GOOD: Using price from database
const book = await Book.findById(item.bookId);
const itemTotal = book.price * item.quantity; // ✅ SECURE
```

### ✅ Stock Management
- Stock is checked before order creation
- Stock is deducted atomically
- Stock is restored when order is cancelled
- All operations use transactions

### ✅ Authorization
- Users can only view/create their own orders
- Admins have full access to all orders
- Order ownership is verified on every request

### ✅ Transaction Safety
MongoDB transactions ensure:
- All stock updates succeed or none do
- Order creation and stock updates are atomic
- No partial updates on errors
- Data consistency is maintained

---

## 🧪 Testing Examples

### Create Order (User):
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "items": [
      { "bookId": "BOOK_ID_1", "quantity": 2 },
      { "bookId": "BOOK_ID_2", "quantity": 1 }
    ]
  }'
```

### Get My Orders (User):
```bash
curl -X GET http://localhost:5000/api/orders/my-orders \
  -H "Authorization: Bearer USER_TOKEN"
```

### Get All Orders (Admin):
```bash
curl -X GET "http://localhost:5000/api/orders/admin/all?status=Processing&page=1&limit=10" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

### Update Order Status (Admin):
```bash
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{ "status": "Shipping" }'
```

### Cancel Order & Restore Stock (Admin):
```bash
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{ "status": "Cancelled" }'
```

### Get Order Statistics (Admin):
```bash
curl -X GET http://localhost:5000/api/orders/admin/stats \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

---

## 📊 Order Status Workflow

```
┌─────────────┐
│  Processing │ ◄── New order created
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Shipping   │ ◄── Order dispatched
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Delivered  │ ◄── Order completed
└─────────────┘

       OR

┌─────────────┐
│  Cancelled  │ ◄── Stock restored
└─────────────┘
```

---

## ⚠️ Important Notes

1. **Stock Management**
   - Stock is deducted immediately when order is created
   - Stock is restored when order is cancelled
   - Check stock availability before creating orders

2. **Price Snapshot**
   - Order stores the price at time of purchase
   - Price changes in books don't affect existing orders
   - Each order item has its own price field

3. **Transaction Safety**
   - All stock operations use MongoDB transactions
   - If any item fails, entire order is rolled back
   - Ensures data consistency at all times

4. **Authorization**
   - Users: Create orders, view own orders only
   - Admins: Full access - view all, update status, statistics

---

## 🎯 Key Features Summary

✅ **Transaction-safe order creation**  
✅ **Automatic stock management**  
✅ **Price security from database**  
✅ **Stock validation before order**  
✅ **Auto-restore stock on cancel**  
✅ **User order history**  
✅ **Admin order management**  
✅ **Order status tracking**  
✅ **Revenue statistics**  
✅ **Pagination & filtering**  
✅ **Population of related data**  
✅ **Authorization & access control**  

---

## 📁 Related Files
```
demo/
├── models/Order.js              # Order schema
├── controllers/orderController.js  # Order logic
└── routes/orderRoutes.js        # Order routes
```

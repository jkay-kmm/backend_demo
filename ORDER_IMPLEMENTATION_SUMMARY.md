# 📦 Order Module - Complete Implementation Summary

## ✅ Bước 4: Module Order - Hoàn thành

---

## 📊 Overview

Module Order quản lý toàn bộ quy trình đặt hàng với:
- ✅ MongoDB Transactions (đảm bảo tính toàn vẹn dữ liệu)
- ✅ Automatic Stock Management (tự động quản lý tồn kho)
- ✅ Price Security (bảo mật giá từ database)
- ✅ Stock Validation (kiểm tra hàng tồn kho)
- ✅ Order History (lịch sử đơn hàng)
- ✅ Admin Controls (quản lý đơn hàng cho admin)

---

## 🗂️ 1. Order Model (`models/Order.js`)

### Schema Structure:
```javascript
{
  user: ObjectId (ref: 'User', required),
  items: [
    {
      book: ObjectId (ref: 'Book', required),
      quantity: Number (min: 1, required),
      price: Number (min: 0, required) // Price snapshot
    }
  ],
  totalAmount: Number (required, min: 0),
  status: String (enum: ['Processing', 'Shipping', 'Delivered', 'Cancelled']),
  timestamps: true (createdAt, updatedAt)
}
```

### Key Features:
- **User reference** - Liên kết với user đặt hàng
- **Items array** - Danh sách sản phẩm trong đơn
- **Price snapshot** - Lưu giá tại thời điểm đặt hàng
- **Status tracking** - Theo dõi trạng thái đơn hàng
- **Automatic timestamps** - Tự động ghi nhận thời gian

---

## 🎮 2. Order Controller (`controllers/orderController.js`)

### ✅ **Function: `createOrder()`** (User)

**Yêu cầu:** Nhận danh sách items (bookId, quantity)

**Implementation Flow:**

```javascript
// 1. Start MongoDB Transaction
const session = await mongoose.startSession();
session.startTransaction();

// 2. Validate Input
if (!items || !Array.isArray(items) || items.length === 0) {
  throw error;
}

// 3. Loop through items
for (const item of items) {
  // 3a. Get book from DB (for security - real price)
  const book = await Book.findById(item.bookId).session(session);
  
  // 3b. Check stock availability
  if (book.stock < item.quantity) {
    await session.abortTransaction();
    throw error: "Insufficient stock";
  }
  
  // 3c. Deduct stock
  book.stock -= item.quantity;
  await book.save({ session });
  
  // 3d. Calculate total with DB price
  const itemTotal = book.price * item.quantity;
  totalAmount += itemTotal;
  
  // 3e. Add to order items (with price snapshot)
  orderItems.push({
    book: book._id,
    quantity: item.quantity,
    price: book.price // Store price at time of order
  });
}

// 4. Create Order
const order = await Order.create([{
  user: req.user._id,
  items: orderItems,
  totalAmount
}], { session });

// 5. Commit Transaction
await session.commitTransaction();

// 6. Return populated order
return order with user and book details;
```

**Key Security Features:**
1. ✅ **Price từ DB** - Không tin giá từ client
2. ✅ **Stock validation** - Kiểm tra tồn kho trước khi đặt
3. ✅ **Transaction** - Rollback nếu bất kỳ item nào fail
4. ✅ **Price snapshot** - Lưu giá tại thời điểm order

**Error Handling:**
- Book not found → 404
- Insufficient stock → 400 với thông báo chi tiết
- Any error → Rollback transaction

---

### ✅ **Function: `getMyOrders()`** (User)

**Requirement:** Lấy lịch sử đơn hàng của user đang login

**Implementation:**
```javascript
const orders = await Order.find({ user: req.user._id })
  .populate('items.book', 'title author image price')
  .sort({ createdAt: -1 }); // Sort by newest first
```

**Features:**
- ✅ Filter by current user ID
- ✅ Populate book details
- ✅ Sort by newest first (createdAt: -1)
- ✅ Return count + data

---

### ✅ **Function: `getOrderById()`** (User/Admin)

**Requirement:** Lấy chi tiết đơn hàng theo ID

**Authorization:**
```javascript
// Check if user is authorized (owner or admin)
if (order.user._id !== req.user._id && req.user.role !== 'admin') {
  return 403: "Not authorized";
}
```

**Features:**
- ✅ Users can only view own orders
- ✅ Admins can view all orders
- ✅ Populate user and book info

---

### ✅ **Function: `getAllOrders()`** (Admin Only)

**Requirement:** Lấy tất cả đơn hàng, populate User info

**Implementation:**
```javascript
const orders = await Order.find(query)
  .populate('user', 'username email fullName')
  .populate('items.book', 'title author image price')
  .sort(sortOptions)
  .skip(skip)
  .limit(limit);
```

**Features:**
- ✅ Populate user info (username, email, fullName)
- ✅ Populate book details
- ✅ Filter by status
- ✅ Pagination support
- ✅ Sorting support
- ✅ Return pagination metadata

**Query Parameters:**
- `status` - Filter by order status
- `page` - Page number
- `limit` - Items per page
- `sortBy` - Sort field
- `order` - Sort order (asc/desc)

---

### ✅ **Function: `updateOrderStatus()`** (Admin Only)

**Requirement:** Cập nhật trạng thái đơn hàng

**Valid Statuses:**
- `Processing` - Đang xử lý
- `Shipping` - Đang vận chuyển
- `Delivered` - Đã giao hàng
- `Cancelled` - Đã hủy

**Special Handling - Cancel Order:**
```javascript
if (status === 'Cancelled' && order.status !== 'Cancelled') {
  // Start transaction
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    // Restore stock for each item
    for (const item of order.items) {
      await Book.findByIdAndUpdate(
        item.book,
        { $inc: { stock: item.quantity } },
        { session }
      );
    }
    
    // Update order status
    order.status = status;
    await order.save({ session });
    
    await session.commitTransaction();
  } catch (error) {
    await session.abortTransaction();
    throw error;
  }
}
```

**Features:**
- ✅ Validate status enum
- ✅ Auto-restore stock when cancelled
- ✅ Use transactions for stock restoration
- ✅ Populate before returning

---

### ✅ **Function: `getOrderStats()`** (Admin Only)

**Bonus Feature** - Thống kê đơn hàng

**Implementation:**
```javascript
// Get total revenue
const revenueStats = await Order.aggregate([
  {
    $group: {
      _id: null,
      totalRevenue: { $sum: '$totalAmount' },
      totalOrders: { $sum: 1 }
    }
  }
]);

// Get orders by status
const statusStats = await Order.aggregate([
  {
    $group: {
      _id: '$status',
      count: { $sum: 1 }
    }
  }
]);
```

**Returns:**
```json
{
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
```

---

## 🛤️ 3. Order Routes (`routes/orderRoutes.js`)

### Route Structure:
```javascript
// Admin routes (must come first to avoid conflicts)
GET    /api/orders/admin/all          → getAllOrders (Admin)
GET    /api/orders/admin/stats        → getOrderStats (Admin)
PUT    /api/orders/:id/status         → updateOrderStatus (Admin)

// User routes
POST   /api/orders                    → createOrder (User)
GET    /api/orders/my-orders          → getMyOrders (User)
GET    /api/orders/:id                → getOrderById (User/Admin)
```

**Middleware Protection:**
- All routes require `verifyToken`
- Admin routes require `verifyToken + verifyAdmin`

---

## 🔒 4. Security Implementation

### ✅ **Price Security**

**BAD (Insecure):**
```javascript
// Client sends price - CAN BE MANIPULATED! ❌
const itemTotal = item.price * item.quantity;
```

**GOOD (Secure):**
```javascript
// Fetch price from database ✅
const book = await Book.findById(item.bookId);
const itemTotal = book.price * item.quantity;
```

---

### ✅ **Transaction Safety**

**Why Transactions?**
```
Without Transaction:
1. Deduct stock from Book A ✅
2. Deduct stock from Book B ❌ (Error)
3. Result: Book A stock deducted but order failed!

With Transaction:
1. Start transaction
2. Deduct stock from Book A ✅
3. Deduct stock from Book B ❌ (Error)
4. Rollback transaction → Book A stock restored!
```

**Implementation:**
```javascript
const session = await mongoose.startSession();
session.startTransaction();

try {
  // All operations use { session }
  await book.save({ session });
  await Order.create([...], { session });
  
  // Success - commit
  await session.commitTransaction();
} catch (error) {
  // Error - rollback
  await session.abortTransaction();
  throw error;
} finally {
  session.endSession();
}
```

---

### ✅ **Stock Management**

**Operations:**
1. **Create Order** → Deduct stock
2. **Cancel Order** → Restore stock
3. **Check Stock** → Validate before creating

**Stock Deduction:**
```javascript
if (book.stock < item.quantity) {
  throw error: "Insufficient stock";
}
book.stock -= item.quantity;
await book.save({ session });
```

**Stock Restoration (on cancel):**
```javascript
await Book.findByIdAndUpdate(
  item.book,
  { $inc: { stock: item.quantity } }, // Increment stock
  { session }
);
```

---

## 📊 5. Order Status Workflow

```
User creates order
       ↓
┌──────────────┐
│  Processing  │ ← Initial status
└──────┬───────┘
       │
       ↓ (Admin updates)
┌──────────────┐
│   Shipping   │
└──────┬───────┘
       │
       ↓ (Admin updates)
┌──────────────┐
│  Delivered   │ ← Final status (success)
└──────────────┘

       OR
       
┌──────────────┐
│  Cancelled   │ ← Stock restored automatically
└──────────────┘
```

---

## 🧪 6. Testing Examples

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
curl -X GET "http://localhost:5000/api/orders/admin/all?status=Processing" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

### Update Status (Admin):
```bash
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{ "status": "Shipping" }'
```

### Cancel Order (Admin):
```bash
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{ "status": "Cancelled" }'
```

---

## 📁 7. Files Updated/Created

### Created:
- ✅ `models/Order.js`
- ✅ `controllers/orderController.js`
- ✅ `routes/orderRoutes.js`
- ✅ `ORDER_API_DOCS.md`

### Updated:
- ✅ `server.js` - Added order routes
- ✅ `seed.js` - Added sample orders
- ✅ `README.md` - Added order documentation

---

## 🎯 8. All Requirements Met

### ✅ Model:
- [x] Created `models/Order.js`
- [x] Schema matches ERD exactly
- [x] User, items, totalAmount, status fields
- [x] Status enum correct
- [x] Timestamps enabled

### ✅ createOrder (User):
- [x] Receives items array (bookId, quantity)
- [x] Loops through items
- [x] Fetches price from DB (security)
- [x] Calculates totalAmount
- [x] Checks stock availability
- [x] Throws error if insufficient stock
- [x] Deducts stock from Books collection
- [x] Creates new Order
- [x] Uses transactions for safety

### ✅ getMyOrders (User):
- [x] Gets orders of logged-in user
- [x] Sorts by newest (createdAt: -1)
- [x] Populates book details

### ✅ getAllOrders (Admin):
- [x] Gets all orders
- [x] Populates user info
- [x] Includes filtering
- [x] Includes pagination

### ✅ updateOrderStatus (Admin):
- [x] Updates order status
- [x] Validates status enum
- [x] Restores stock when cancelled
- [x] Uses transactions

---

## 🎉 Summary

**Module Order đã hoàn thành 100% với:**

✅ MongoDB Transactions cho data integrity  
✅ Automatic Stock Management  
✅ Price Security (từ DB, không từ client)  
✅ Stock Validation trước khi order  
✅ Auto-restore stock khi cancel  
✅ Order History cho users  
✅ Admin Management đầy đủ  
✅ Status Tracking  
✅ Revenue Statistics (bonus)  
✅ Pagination & Filtering  
✅ Complete Authorization  
✅ Error Handling toàn diện  
✅ Documentation chi tiết  

**Module này là trọng tâm của hệ thống e-commerce và đã được implement với best practices về security, transaction handling, và data integrity!** 🚀

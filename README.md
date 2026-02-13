# 📚 Bookstore API - Complete Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Edit `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/bookstore
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

### 3. Seed Database

#### Option 1: Vietnamese Data (Recommended for Vietnam Market)
```bash
npm run seeder
# hoặc
node seeder.js
```
This will create:
- 2 users (1 admin, 1 user)
- 3 categories (Kinh tế, Văn học, Thiếu nhi)
- 10 Vietnamese books

**Login credentials:**
- Admin: `admin@gmail.com` / `123456`
- User: `user@gmail.com` / `123456`

[📖 Full Seeder Guide](./SEEDER_GUIDE.md)

#### Option 2: English Data
```bash
npm run seed
```
This will create:
- 2 users (1 admin, 1 regular user)
- 5 categories (Fiction, Sci-Fi, Mystery, Romance, Non-Fiction)
- 10 English books
- 2 sample orders

**Login credentials:**
- Admin: `admin@bookstore.com` / `admin123`
- User: `user@bookstore.com` / `user123`

### 4. Start Server
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

Server will run at: `http://localhost:5000`

---

## 📋 API Modules

### 🔐 Authentication (`/api/auth`)
- `POST /register` - Register new user (Public)
- `POST /login` - Login user (Public)
- `GET /profile` - Get user profile (Protected)

[Full Documentation](./API_DOCS.md)

---

### 📚 Categories (`/api/categories`)
- `GET /` - Get all categories (Public)
- `GET /:id` - Get category by ID (Public)
- `POST /` - Create category (Admin Only)
- `PUT /:id` - Update category (Admin Only)
- `DELETE /:id` - Delete category (Admin Only)

---

### 📖 Books (`/api/books`)

#### Public Routes:
- `GET /` - Get all books with filtering & pagination
  - Query params: `category`, `minPrice`, `maxPrice`, `search`, `page`, `limit`, `sortBy`, `order`
- `GET /:id` - Get book by ID

#### Admin Routes:
- `POST /` - Create book
- `PUT /:id` - Update book
- `DELETE /:id` - Delete book

[Full Documentation](./BOOKS_API_DOCS.md)

---

### 📦 Orders (`/api/orders`)

#### User Routes:
- `POST /` - Create new order (Protected)
- `GET /my-orders` - Get user's order history (Protected)
- `GET /:id` - Get order by ID (Protected)

#### Admin Routes:
- `GET /admin/all` - Get all orders with filtering
- `PUT /:id/status` - Update order status
- `GET /admin/stats` - Get order statistics

[Full Documentation](./ORDER_API_DOCS.md)

---

## 🔍 API Usage Examples

### Step 1: Register Admin User (Manual - First Time)
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@bookstore.com",
    "password": "admin123",
    "fullName": "Admin User"
  }'
```

### Step 2: Update User to Admin Role (MongoDB)
Connect to MongoDB and update:
```javascript
db.users.updateOne(
  { email: "admin@bookstore.com" },
  { $set: { role: "admin" } }
)
```

OR use seed script: `npm run seed`

### Step 3: Login as Admin
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@bookstore.com",
    "password": "admin123"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": { ... }
  }
}
```

Save the token for next requests!

### Step 4: Create Category (Admin)
```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Fiction",
    "description": "Fictional books and novels"
  }'
```

### Step 5: Create Book (Admin)
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Harry Potter",
    "author": "J.K. Rowling",
    "price": 29.99,
    "stock": 100,
    "category": "CATEGORY_ID_FROM_STEP_4",
    "image": "https://example.com/image.jpg",
    "description": "A magical story"
  }'
```

### Step 6: Get Books with Filtering (Public)
```bash
# Search books
curl "http://localhost:5000/api/books?search=harry"

# Filter by price range
curl "http://localhost:5000/api/books?minPrice=10&maxPrice=50"

# Filter by category
curl "http://localhost:5000/api/books?category=CATEGORY_ID"

# Pagination
curl "http://localhost:5000/api/books?page=1&limit=5"

# Combined filters
curl "http://localhost:5000/api/books?search=harry&minPrice=20&maxPrice=50&page=1&limit=10&sortBy=price&order=asc"
```

---

## 🧪 Testing with Postman

### 1. Create Environment Variables
- `baseUrl`: `http://localhost:5000`
- `adminToken`: (Save after login)

### 2. Test Sequence

#### Collection 1: Auth
1. POST `{{baseUrl}}/api/auth/register`
2. POST `{{baseUrl}}/api/auth/login` → Save token
3. GET `{{baseUrl}}/api/auth/profile` (Header: `Authorization: Bearer {{adminToken}}`)

#### Collection 2: Categories
1. GET `{{baseUrl}}/api/categories` (Public)
2. POST `{{baseUrl}}/api/categories` (Admin)
3. PUT `{{baseUrl}}/api/categories/:id` (Admin)
4. DELETE `{{baseUrl}}/api/categories/:id` (Admin)

#### Collection 3: Books
1. GET `{{baseUrl}}/api/books` (Public)
2. GET `{{baseUrl}}/api/books?search=harry&minPrice=10` (Public)
3. POST `{{baseUrl}}/api/books` (Admin)
4. PUT `{{baseUrl}}/api/books/:id` (Admin)
5. DELETE `{{baseUrl}}/api/books/:id` (Admin)

#### Collection 4: Orders
1. POST `{{baseUrl}}/api/orders` (User)
2. GET `{{baseUrl}}/api/orders/my-orders` (User)
3. GET `{{baseUrl}}/api/orders/:id` (User)
4. GET `{{baseUrl}}/api/orders/admin/all` (Admin)
5. PUT `{{baseUrl}}/api/orders/:id/status` (Admin)
6. GET `{{baseUrl}}/api/orders/admin/stats` (Admin)

---

## 🛡️ Authorization

### Public Routes (No Token Required)
- All GET requests for books and categories
- Auth register and login

### Protected Routes (Token Required)
- `GET /api/auth/profile`
- All order creation and viewing: `/api/orders`

### Admin Routes (Admin Token Required)
- All POST, PUT, DELETE for books and categories
- All order management: `/api/orders/admin/*`

### Token Format
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📁 Project Structure
```
demo/
├── config/
│   └── db.js                    # MongoDB connection
├── controllers/
│   ├── authController.js        # Auth logic
│   ├── categoryController.js    # Category CRUD
│   ├── bookController.js        # Book CRUD + filtering
│   └── orderController.js       # Order management + transactions
├── middleware/
│   └── auth.js                  # JWT & Admin verification
├── models/
│   ├── User.js                  # User schema
│   ├── Category.js              # Category schema
│   ├── Book.js                  # Book schema
│   └── Order.js                 # Order schema
├── routes/
│   ├── authRoutes.js            # Auth endpoints
│   ├── categoryRoutes.js        # Category endpoints
│   ├── bookRoutes.js            # Book endpoints
│   └── orderRoutes.js           # Order endpoints
├── .env                         # Environment variables
├── .gitignore                   # Git ignore
├── package.json                 # Dependencies
├── seed.js                      # Seed sample data
├── server.js                    # Main server file
├── API_DOCS.md                  # Auth API docs
├── BOOKS_API_DOCS.md            # Books & Categories docs
├── ORDER_API_DOCS.md            # Order API docs
└── README.md                    # This file
```

---

## 🎯 Features Implemented

### ✅ Books Module
- **CRUD Operations** - Create, Read, Update, Delete
- **Filtering** - By category, price range
- **Searching** - Full-text search in title & author
- **Pagination** - Page & limit support
- **Sorting** - Sort by any field (price, title, date)
- **Population** - Auto-populate category info
- **Admin Protection** - Only admins can modify

### ✅ Categories Module
- **Full CRUD** - Create, Read, Update, Delete
- **Admin Protection** - Only admins can modify
- **Unique Names** - Prevent duplicate categories
- **Public Access** - Anyone can view

### ✅ Orders Module
- **Transaction-Safe Orders** - MongoDB transactions for atomicity
- **Stock Management** - Auto-deduct and restore inventory
- **Price Security** - Prices fetched from database, not client
- **Order History** - Users can view their order history
- **Admin Management** - Full order control for admins
- **Status Tracking** - Processing, Shipping, Delivered, Cancelled
- **Revenue Statistics** - Order analytics for admins
- **Stock Validation** - Check availability before order creation

### ✅ Authentication
- **JWT Tokens** - 30-day expiration
- **Password Hashing** - bcrypt with salt
- **Role-Based Access** - User & Admin roles
- **Middleware Protection** - verifyToken & verifyAdmin

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB service
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

### Invalid Token
```
{ "success": false, "message": "Invalid token" }
```
**Solution:** 
1. Login again to get new token
2. Check token format: `Bearer <token>`

### Access Denied (Admin Only)
```
{ "success": false, "message": "Access denied. Admin only" }
```
**Solution:** 
1. Ensure user role is "admin"
2. Run seed script: `npm run seed`
3. Or manually update in MongoDB

---

## 📞 Support

For issues or questions, refer to:
- [API_DOCS.md](./API_DOCS.md) - Authentication API
- [BOOKS_API_DOCS.md](./BOOKS_API_DOCS.md) - Books & Categories API

---

## 📝 License
ISC

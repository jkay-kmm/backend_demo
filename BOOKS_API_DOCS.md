# Books & Categories API Documentation

## 📚 Categories Endpoints

### Base URL
```
http://localhost:5000/api/categories
```

---

### 1. Get All Categories (Public)
**GET** `/api/categories`

**Success Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Fiction",
      "description": "Fictional books and novels",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### 2. Get Category by ID (Public)
**GET** `/api/categories/:id`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Fiction",
    "description": "Fictional books and novels"
  }
}
```

---

### 3. Create Category (Admin Only)
**POST** `/api/categories`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "name": "Science Fiction",
  "description": "Sci-fi books and novels"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Science Fiction",
    "description": "Sci-fi books and novels",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 4. Update Category (Admin Only)
**PUT** `/api/categories/:id`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "name": "Science Fiction & Fantasy",
  "description": "Updated description"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Category updated successfully",
  "data": { ... }
}
```

---

### 5. Delete Category (Admin Only)
**DELETE** `/api/categories/:id`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Category deleted successfully"
}
```

---

## 📖 Books Endpoints

### Base URL
```
http://localhost:5000/api/books
```

---

### 1. Get Bestseller Books (Public)
**GET** `/api/books/bestsellers`

**Query Parameters:**
- `limit` - Number of books to return (default: 8)

**Example:**
```
GET /api/books/bestsellers?limit=8
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 8,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "title": "Harry Potter and the Sorcerer's Stone",
      "author": "J.K. Rowling",
      "price": 29.99,
      "stock": 100,
      "category": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Fiction",
        "description": "Fictional books"
      },
      "image": "https://example.com/image.jpg",
      "description": "A magical adventure...",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

**Note:** Currently sorted by stock (highest first). Can be modified to sort by actual sales data.

---

### 2. Get All Books with Filtering & Pagination (Public)
**GET** `/api/books`

**Query Parameters:**
- `category` - Filter by category ID
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `search` - Search in title and author
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sortBy` - Sort field (default: 'createdAt')
- `order` - Sort order: 'asc' or 'desc' (default: 'desc')

**Examples:**

```
# Get all books
GET /api/books

# Search books
GET /api/books?search=harry

# Filter by category
GET /api/books?category=507f1f77bcf86cd799439011

# Filter by price range
GET /api/books?minPrice=10&maxPrice=50

# Pagination
GET /api/books?page=2&limit=20

# Sort by price ascending
GET /api/books?sortBy=price&order=asc

# Combined filters
GET /api/books?category=507f1f77bcf86cd799439011&minPrice=10&maxPrice=50&search=fantasy&page=1&limit=10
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
      "_id": "507f1f77bcf86cd799439013",
      "title": "Harry Potter and the Sorcerer's Stone",
      "author": "J.K. Rowling",
      "price": 29.99,
      "stock": 100,
      "category": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Fiction",
        "description": "Fictional books"
      },
      "image": "https://example.com/image.jpg",
      "description": "A magical adventure...",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Book by ID (Public)
**GET** `/api/books/:id`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Harry Potter and the Sorcerer's Stone",
    "author": "J.K. Rowling",
    "price": 29.99,
    "stock": 100,
    "category": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Fiction",
      "description": "Fictional books"
    },
    "image": "https://example.com/image.jpg",
    "description": "A magical adventure..."
  }
}
```

---

### 4. Create Book (Admin Only)
**POST** `/api/books`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "price": 15.99,
  "stock": 50,
  "category": "507f1f77bcf86cd799439011",
  "image": "https://example.com/gatsby.jpg",
  "description": "A classic American novel..."
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": { ... }
}
```

---

### 5. Update Book (Admin Only)
**PUT** `/api/books/:id`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "price": 19.99,
  "stock": 75
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": { ... }
}
```

---

### 6. Delete Book (Admin Only)
**DELETE** `/api/books/:id`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Book deleted successfully"
}
```

---

## 🧪 Test Examples with cURL

### Create Category (Admin):
```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "Fiction",
    "description": "Fictional books and novels"
  }'
```

### Create Book (Admin):
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "Harry Potter",
    "author": "J.K. Rowling",
    "price": 29.99,
    "stock": 100,
    "category": "CATEGORY_ID_HERE",
    "image": "https://example.com/image.jpg",
    "description": "A magical story"
  }'
```

### Search Books (Public):
```bash
curl "http://localhost:5000/api/books?search=harry&minPrice=10&maxPrice=50"
```

### Get Books by Category (Public):
```bash
curl "http://localhost:5000/api/books?category=CATEGORY_ID_HERE&page=1&limit=10"
```

---

## 🔑 Key Features

### Books Module:
✅ **Filtering** - By category, price range  
✅ **Searching** - Full-text search in title & author  
✅ **Pagination** - Page & limit support  
✅ **Sorting** - Sort by any field (price, title, date, etc.)  
✅ **Population** - Auto-populate category info with `.populate()`  
✅ **Validation** - Required fields & data type validation  

### Categories Module:
✅ **Full CRUD** - Create, Read, Update, Delete  
✅ **Admin Protection** - Only admins can modify  
✅ **Unique Names** - Prevent duplicate categories  
✅ **Public Access** - Anyone can view categories  

---

## 📁 Updated Project Structure
```
demo/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── categoryController.js    # NEW
│   └── bookController.js        # NEW
├── middleware/
│   └── auth.js
├── models/
│   ├── User.js
│   ├── Category.js              # NEW
│   └── Book.js                  # NEW
├── routes/
│   ├── authRoutes.js
│   ├── categoryRoutes.js        # NEW
│   └── bookRoutes.js            # NEW
├── .env
├── .gitignore
├── package.json
└── server.js
```

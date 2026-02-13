# Bookstore API - Authentication Module

## 🔐 Authentication Endpoints

### Base URL
```
http://localhost:5000/api/auth
```

---

## 📝 API Endpoints

### 1. Register User
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "123456",
  "fullName": "John Doe"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "john_doe",
      "email": "john@example.com",
      "fullName": "John Doe",
      "role": "user"
    }
  }
}
```

---

### 2. Login User
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "john_doe",
      "email": "john@example.com", 
      "fullName": "John Doe",
      "role": "user"
    }
  }
}
```

---

### 3. Get Profile (Protected)
**GET** `/api/auth/profile`

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "john_doe",
      "email": "john@example.com",
      "fullName": "John Doe",
      "role": "user"
    }
  }
}
```

---

## 🛡️ Middleware

### verifyToken
Kiểm tra JWT token trong header `Authorization: Bearer <token>`

**Usage:**
```javascript
router.get('/protected', verifyToken, controller);
```

### verifyAdmin
Kiểm tra user có role admin hay không (phải dùng sau `verifyToken`)

**Usage:**
```javascript
router.delete('/admin-only', verifyToken, verifyAdmin, controller);
```

---

## 🧪 Test with cURL

### Register:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "123456",
    "fullName": "John Doe"
  }'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "123456"
  }'
```

### Get Profile:
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📁 Project Structure
``` 
│   └── db.js
├── controllers/
│   └── authController.js    # register, login, getProfile
├── middleware/
│   └── auth.js              # verifyToken, verifyAdmin
├── models/
│   └── User.js              # User schema + bcrypt methods
├── routes/
│   └── authRoutes.js        # Auth routes
├── .env
├── .gitignore
├── package.json
└── server.js
```

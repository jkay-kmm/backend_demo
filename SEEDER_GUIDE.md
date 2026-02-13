# 🌱 Seeder Script - Hướng dẫn sử dụng

## 📝 Tổng quan

Script `seeder.js` là công cụ tạo dữ liệu mẫu nhanh chóng cho hệ thống Bookstore API.

---

## 🚀 Cách sử dụng

### Chạy trực tiếp:
```bash
node seeder.js
```

### Hoặc dùng npm script:
```bash
npm run seeder
```

---

## 📦 Dữ liệu được tạo

### 👥 Users (2):
1. **Admin User**
   - Email: `admin@gmail.com`
   - Password: `123456`
   - Role: `admin`
   - Full Name: Admin User

2. **Normal User**
   - Email: `user@gmail.com`
   - Password: `123456`
   - Role: `user`
   - Full Name: Normal User

---

### 📚 Categories (3):

| STT | Tên danh mục | Mô tả |
|-----|--------------|-------|
| 1   | Kinh tế      | Sách về kinh tế, tài chính, đầu tư và quản trị doanh nghiệp |
| 2   | Văn học      | Tiểu thuyết, truyện ngắn và các tác phẩm văn học |
| 3   | Thiếu nhi    | Sách dành cho trẻ em và thiếu niên |

---

### 📖 Books (10):

#### Kinh tế (4 cuốn):
1. **Dạy Con Làm Giàu** - Robert Kiyosaki - 89,000đ (Stock: 50)
2. **Sapiens - Lược Sử Loài Người** - Yuval Noah Harari - 199,000đ (Stock: 75)
3. **Tuổi Trẻ Đáng Giá Bao Nhiêu** - Rosie Nguyễn - 69,000đ (Stock: 120)
4. **Đắc Nhân Tâm** - Dale Carnegie - 79,000đ (Stock: 150)

#### Văn học (4 cuốn):
5. **Nhà Giả Kim** - Paulo Coelho - 79,000đ (Stock: 100)
6. **Cây Cam Ngọt Của Tôi** - José Mauro de Vasconcelos - 99,000đ (Stock: 80)
7. **Những Tấm Lòng Cao Cả** - Edmondo de Amicis - 89,000đ (Stock: 90)
8. **Tôi Thấy Hoa Vàng Trên Cỏ Xanh** - Nguyễn Nhật Ánh - 109,000đ (Stock: 110)

#### Thiếu nhi (3 cuốn):
9. **Doraemon - Chú Mèo Máy Đến Từ Tương Lai** - Fujiko F. Fujio - 25,000đ (Stock: 200)
10. **Dế Mèn Phiêu Lưu Ký** - Tô Hoài - 49,000đ (Stock: 130)
11. **Totto-Chan - Cô Bé Bên Cửa Sổ** - Tetsuko Kuroyanagi - 79,000đ (Stock: 95)

---

## 🔍 Chi tiết thực thi

### Script sẽ thực hiện theo thứ tự:

1. **Kết nối MongoDB**
   ```
   ✅ MongoDB connected successfully
   ```

2. **Xóa dữ liệu cũ**
   - Xóa tất cả Users
   - Xóa tất cả Categories
   - Xóa tất cả Books
   - Xóa tất cả Orders
   ```
   🗑️  Clearing existing data...
   ✅ All collections cleared
   ```

3. **Tạo Users**
   ```
   👤 Creating users...
      ✓ Admin created: admin@gmail.com
      ✓ User created: user@gmail.com
   ```

4. **Tạo Categories**
   ```
   📚 Creating categories...
      ✓ Created 3 categories:
        - Kinh tế
        - Văn học
        - Thiếu nhi
   ```

5. **Tạo Books**
   ```
   📖 Creating books...
      ✓ Created 10 books:
        1. Dạy Con Làm Giàu - 89,000đ (Stock: 50)
        2. Nhà Giả Kim - 79,000đ (Stock: 100)
        ...
   ```

6. **Hiển thị Summary**
   ```
   📊 Seeding Summary:
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      👥 Users:      2
      📚 Categories: 3
      📖 Books:      10
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ```

7. **Hiển thị Login Info**
   ```
   🔐 Login Credentials:
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      👨‍💼 Admin:
         Email:    admin@gmail.com
         Password: 123456

      👤 User:
         Email:    user@gmail.com
         Password: 123456
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ```

---

## 📋 Output mẫu

```bash
$ node seeder.js

🚀 Starting data seeding...

🗑️  Clearing existing data...
✅ All collections cleared

👤 Creating users...
   ✓ Admin created: admin@gmail.com
   ✓ User created: user@gmail.com

📚 Creating categories...
   ✓ Created 3 categories:
     - Kinh tế
     - Văn học
     - Thiếu nhi

📖 Creating books...
   ✓ Created 10 books:
     1. Dạy Con Làm Giàu - 89,000đ (Stock: 50)
     2. Nhà Giả Kim - 79,000đ (Stock: 100)
     3. Sapiens - Lược Sử Loài Người - 199,000đ (Stock: 75)
     4. Tuổi Trẻ Đáng Giá Bao Nhiêu - 69,000đ (Stock: 120)
     5. Đắc Nhân Tâm - 79,000đ (Stock: 150)
     6. Cây Cam Ngọt Của Tôi - 99,000đ (Stock: 80)
     7. Những Tấm Lòng Cao Cả - 89,000đ (Stock: 90)
     8. Tôi Thấy Hoa Vàng Trên Cỏ Xanh - 109,000đ (Stock: 110)
     9. Doraemon - Chú Mèo Máy Đến Từ Tương Lai - 25,000đ (Stock: 200)
     10. Dế Mèn Phiêu Lưu Ký - 49,000đ (Stock: 130)

📊 Seeding Summary:
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   👥 Users:      2
   📚 Categories: 3
   📖 Books:      10
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔐 Login Credentials:
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   👨‍💼 Admin:
      Email:    admin@gmail.com
      Password: 123456

   👤 User:
      Email:    user@gmail.com
      Password: 123456
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ Seeding completed successfully!
```

---

## ⚙️ Cấu hình

### Yêu cầu:
- Node.js đã cài đặt
- MongoDB đang chạy
- File `.env` đã cấu hình đúng:
  ```
  PORT=5000
  MONGO_URI=mongodb://localhost:27017/bookstore
  JWT_SECRET=your_jwt_secret_key
  ```

---

## ⚠️ Lưu ý quan trọng

### 🔴 Xóa dữ liệu
Script này sẽ **XÓA TẤT CẢ** dữ liệu hiện có trong database trước khi insert dữ liệu mới:
- ❌ Tất cả Users
- ❌ Tất cả Categories
- ❌ Tất cả Books
- ❌ Tất cả Orders

**⚠️ KHÔNG chạy script này trên production database!**

### 🟢 Sử dụng an toàn
- ✅ Development environment
- ✅ Testing environment
- ✅ Local database
- ❌ **KHÔNG** trên Production

---

## 🧪 Test sau khi Seed

### 1. Login Admin
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@gmail.com",
    "password": "123456"
  }'
```

### 2. Get All Categories
```bash
curl http://localhost:5000/api/categories
```

### 3. Get All Books
```bash
curl http://localhost:5000/api/books
```

### 4. Search Books by Category
```bash
# Get Kinh tế books
curl "http://localhost:5000/api/books?search=kinh+tế"

# Get Văn học books
curl "http://localhost:5000/api/books?search=văn+học"
```

---

## 🔄 So sánh seed.js vs seeder.js

| Feature | seed.js (Original) | seeder.js (New) |
|---------|-------------------|-----------------|
| Users | admin@bookstore.com | admin@gmail.com ✅ |
| Password | admin123, user123 | 123456 ✅ |
| Categories | 5 (English) | 3 (Tiếng Việt) ✅ |
| Books | 10 (English) | 10 (Tiếng Việt) ✅ |
| Orders | Yes | No |
| Output | Simple | Detailed ✅ |
| Format | Basic | Beautiful ✅ |

---

## 💡 Tips

### Chạy lại nhiều lần
```bash
# Script an toàn để chạy nhiều lần
node seeder.js
node seeder.js
node seeder.js
# Mỗi lần sẽ xóa hết và tạo mới
```

### Kết hợp với Dev Server
```bash
# Terminal 1: Seed data
node seeder.js

# Terminal 2: Start server
npm run dev

# Terminal 3: Test API
curl http://localhost:5000/api/books
```

---

## 📁 File Structure
```
demo/
├── seeder.js          ← New seeder script
├── seed.js            ← Original seed script
├── models/
│   ├── User.js
│   ├── Category.js
│   ├── Book.js
│   └── Order.js
├── .env
└── package.json
```

---

## ✅ Checklist Requirements

- [x] Script độc lập (seeder.js)
- [x] Chạy `node seeder.js` là có data ngay
- [x] 1 Admin User (admin@gmail.com / 123456)
- [x] 1 Normal User (user@gmail.com / 123456)
- [x] 3 Categories (Kinh tế, Văn học, Thiếu nhi)
- [x] 10 Books mẫu (chia đều vào categories)
- [x] Books có ảnh placeholder
- [x] Xóa sạch dữ liệu cũ trước khi insert
- [x] Output đẹp và chi tiết
- [x] Error handling

---

## 🎯 Kết luận

Script `seeder.js` cung cấp:
- ✅ Dữ liệu mẫu phù hợp với thị trường Việt Nam
- ✅ Dễ dàng setup và test
- ✅ Output rõ ràng, dễ đọc
- ✅ An toàn với error handling
- ✅ Sẵn sàng cho demo và development

**Chỉ cần chạy `node seeder.js` và bạn đã có đầy đủ dữ liệu để test API!** 🚀

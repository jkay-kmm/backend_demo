# Bookstore API - Test Script
# Run these commands after starting the server (npm run dev)

echo "==================== BOOKSTORE API TEST ===================="
echo ""

# 1. Register Admin
echo "1. Registering admin user..."
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@bookstore.com",
    "password": "admin123",
    "fullName": "Admin User"
  }'
echo -e "\n"

# 2. Login Admin
echo "2. Logging in as admin..."
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@bookstore.com",
    "password": "admin123"
  }' | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "Token: $TOKEN"
echo -e "\n"

# 3. Create Category
echo "3. Creating Fiction category..."
CATEGORY_ID=$(curl -s -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Fiction",
    "description": "Fictional books and novels"
  }' | grep -o '"_id":"[^"]*' | cut -d'"' -f4)
echo "Category ID: $CATEGORY_ID"
echo -e "\n"

# 4. Get All Categories
echo "4. Getting all categories..."
curl -X GET http://localhost:5000/api/categories
echo -e "\n\n"

# 5. Create Book
echo "5. Creating a book..."
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"title\": \"Harry Potter and the Sorcerer's Stone\",
    \"author\": \"J.K. Rowling\",
    \"price\": 29.99,
    \"stock\": 100,
    \"category\": \"$CATEGORY_ID\",
    \"image\": \"https://via.placeholder.com/300x400?text=Harry+Potter\",
    \"description\": \"The magical journey begins...\"
  }"
echo -e "\n\n"

# 6. Get All Books
echo "6. Getting all books..."
curl -X GET http://localhost:5000/api/books
echo -e "\n\n"

# 7. Search Books
echo "7. Searching for 'Harry'..."
curl -X GET "http://localhost:5000/api/books?search=harry"
echo -e "\n\n"

# 8. Filter by Price
echo "8. Filtering books (price 20-50)..."
curl -X GET "http://localhost:5000/api/books?minPrice=20&maxPrice=50"
echo -e "\n\n"

# 9. Get User Profile
echo "9. Getting user profile..."
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer $TOKEN"
echo -e "\n\n"

echo "==================== TEST COMPLETED ===================="

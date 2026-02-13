require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Category = require('./models/Category');
const Book = require('./models/Book');
const Order = require('./models/Order');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Book.deleteMany();
    await Order.deleteMany();
    console.log('🗑️  Cleared existing data');

    // Create Admin User
    const admin = await User.create({
      username: 'admin',
      email: 'admin@bookstore.com',
      password: 'admin123',
      fullName: 'Admin User',
      role: 'admin',
    });
    console.log('👤 Admin created:', admin.email);

    // Create Regular User
    const user = await User.create({
      username: 'user',
      email: 'user@bookstore.com',
      password: 'user123',
      fullName: 'Regular User',
      role: 'user',
    });
    console.log('👤 User created:', user.email);

    // Create Categories
    const categories = await Category.insertMany([
      {
        name: 'Fiction',
        description: 'Fictional books and novels',
      },
      {
        name: 'Science Fiction',
        description: 'Sci-fi books and futuristic stories',
      },
      {
        name: 'Mystery',
        description: 'Mystery and thriller books',
      },
      {
        name: 'Romance',
        description: 'Romantic novels and love stories',
      },
      {
        name: 'Non-Fiction',
        description: 'Educational and informative books',
      },
    ]);
    console.log(`📚 Created ${categories.length} categories`);

    // Create Books
    const books = await Book.insertMany([
      {
        title: "Harry Potter and the Sorcerer's Stone",
        author: 'J.K. Rowling',
        price: 29.99,
        stock: 100,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x400?text=Harry+Potter',
        description: 'The magical journey of Harry Potter begins...',
      },
      {
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        price: 24.99,
        stock: 80,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x400?text=The+Hobbit',
        description: 'A fantasy adventure in Middle Earth...',
      },
      {
        title: 'Dune',
        author: 'Frank Herbert',
        price: 19.99,
        stock: 60,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x400?text=Dune',
        description: 'A science fiction masterpiece...',
      },
      {
        title: 'The Martian',
        author: 'Andy Weir',
        price: 15.99,
        stock: 90,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x400?text=The+Martian',
        description: 'Survival on Mars...',
      },
      {
        title: 'Sherlock Holmes: The Complete Collection',
        author: 'Arthur Conan Doyle',
        price: 34.99,
        stock: 50,
        category: categories[2]._id,
        image: 'https://via.placeholder.com/300x400?text=Sherlock+Holmes',
        description: 'The complete adventures of Sherlock Holmes...',
      },
      {
        title: 'Gone Girl',
        author: 'Gillian Flynn',
        price: 18.99,
        stock: 70,
        category: categories[2]._id,
        image: 'https://via.placeholder.com/300x400?text=Gone+Girl',
        description: 'A psychological thriller...',
      },
      {
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        price: 12.99,
        stock: 120,
        category: categories[3]._id,
        image: 'https://via.placeholder.com/300x400?text=Pride+and+Prejudice',
        description: 'A classic romance novel...',
      },
      {
        title: 'The Notebook',
        author: 'Nicholas Sparks',
        price: 14.99,
        stock: 85,
        category: categories[3]._id,
        image: 'https://via.placeholder.com/300x400?text=The+Notebook',
        description: 'A timeless love story...',
      },
      {
        title: 'Sapiens: A Brief History of Humankind',
        author: 'Yuval Noah Harari',
        price: 22.99,
        stock: 95,
        category: categories[4]._id,
        image: 'https://via.placeholder.com/300x400?text=Sapiens',
        description: 'The history of human civilization...',
      },
      {
        title: 'Atomic Habits',
        author: 'James Clear',
        price: 16.99,
        stock: 110,
        category: categories[4]._id,
        image: 'https://via.placeholder.com/300x400?text=Atomic+Habits',
        description: 'Build good habits, break bad ones...',
      },
    ]);
    console.log(`📖 Created ${books.length} books`);

    // Create sample orders
    const orders = await Order.insertMany([
      {
        user: user._id,
        items: [
          {
            book: books[0]._id,
            quantity: 2,
            price: books[0].price,
          },
          {
            book: books[2]._id,
            quantity: 1,
            price: books[2].price,
          },
        ],
        totalAmount: books[0].price * 2 + books[2].price,
        status: 'Delivered',
      },
      {
        user: user._id,
        items: [
          {
            book: books[8]._id,
            quantity: 1,
            price: books[8].price,
          },
        ],
        totalAmount: books[8].price,
        status: 'Processing',
      },
    ]);
    console.log(`📦 Created ${orders.length} sample orders`);

    console.log('\n✅ Seed data created successfully!');
    console.log('\n📝 Login credentials:');
    console.log('Admin: admin@bookstore.com / admin123');
    console.log('User:  user@bookstore.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error.message);
    process.exit(1);
  }
};

// Run
connectDB().then(() => seedData());

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Book = require('./models/Book');
const Order = require('./models/Order');

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

// Seed data
const seedData = async () => {
  try {
    console.log('🚀 Starting data seeding...\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany();
    await Category.deleteMany();
    await Book.deleteMany();
    await Order.deleteMany();
    console.log('✅ All collections cleared\n');

    // ==================== CREATE USERS ====================
    console.log('👤 Creating users...');
    
    // Admin User
    const admin = await User.create({
      username: 'admin',
      email: 'admin@gmail.com',
      password: '123456',
      fullName: 'Admin User',
      role: 'admin',
    });
    console.log(`   ✓ Admin created: ${admin.email}`);

    // Normal User
    const user = await User.create({
      username: 'user',
      email: 'user@gmail.com',
      password: '123456',
      fullName: 'Normal User',
      role: 'user',
    });
    console.log(`   ✓ User created: ${user.email}\n`);

    // ==================== CREATE CATEGORIES ====================
    console.log('📚 Creating categories...');
    
    const categories = await Category.insertMany([
      {
        name: 'Kinh tế',
        description: 'Sách về kinh tế, tài chính, đầu tư và quản trị doanh nghiệp',
      },
      {
        name: 'Văn học',
        description: 'Tiểu thuyết, truyện ngắn và các tác phẩm văn học',
      },
      {
        name: 'Thiếu nhi',
        description: 'Sách dành cho trẻ em và thiếu niên',
      },
    ]);

    console.log(`   ✓ Created ${categories.length} categories:`);
    categories.forEach((cat) => console.log(`     - ${cat.name}`));
    console.log('');

    // ==================== CREATE BOOKS ====================
    console.log('📖 Creating books...');

    const books = await Book.insertMany([
      // Kinh tế (4 books)
      {
        title: 'Dạy Con Làm Giàu',
        author: 'Robert Kiyosaki',
        price: 89000,
        stock: 50,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x400?text=Day+Con+Lam+Giau',
        description:
          'Cuốn sách kinh điển về tư duy tài chính và đầu tư thông minh.',
      },
      {
        title: 'Nhà Giả Kim',
        author: 'Paulo Coelho',
        price: 79000,
        stock: 100,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x400?text=Nha+Gia+Kim',
        description:
          'Câu chuyện về hành trình tìm kiếm kho báu và ý nghĩa cuộc sống.',
      },
      {
        title: 'Sapiens - Lược Sử Loài Người',
        author: 'Yuval Noah Harari',
        price: 199000,
        stock: 75,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x400?text=Sapiens',
        description:
          'Cuốn sách đột phá về lịch sử loài người từ thời kỳ đồ đá đến hiện đại.',
      },
      {
        title: 'Tuổi Trẻ Đáng Giá Bao Nhiêu',
        author: 'Rosie Nguyễn',
        price: 69000,
        stock: 120,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x400?text=Tuoi+Tre',
        description:
          'Những bài học quý giá về tài chính và phát triển bản thân cho giới trẻ.',
      },
      {
        title: 'Đắc Nhân Tâm',
        author: 'Dale Carnegie',
        price: 79000,
        stock: 150,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x400?text=Dac+Nhan+Tam',
        description:
          'Nghệ thuật giao tiếp và tạo dựng mối quan hệ thành công.',
      },
      // Văn học (3 books)
      {
        title: 'Cây Cam Ngọt Của Tôi',
        author: 'José Mauro de Vasconcelos',
        price: 99000,
        stock: 80,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x400?text=Cay+Cam+Ngot',
        description:
          'Câu chuyện cảm động về tuổi thơ nghèo khó nhưng tràn đầy yêu thương.',
      },
      {
        title: 'Những Tấm Lòng Cao Cả',
        author: 'Edmondo de Amicis',
        price: 89000,
        stock: 90,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x400?text=Tam+Long+Cao+Ca',
        description:
          'Tác phẩm kinh điển về tình bạn, tình thương và lòng nhân ái.',
      },
      {
        title: 'Tôi Thấy Hoa Vàng Trên Cỏ Xanh',
        author: 'Nguyễn Nhật Ánh',
        price: 109000,
        stock: 110,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x400?text=Hoa+Vang+Co+Xanh',
        description:
          'Câu chuyện tuổi thơ đẹp đẽ và day dứt của miền quê Việt Nam.',
      },
      // Thiếu nhi (3 books)
      {
        title: 'Doraemon - Chú Mèo Máy Đến Từ Tương Lai',
        author: 'Fujiko F. Fujio',
        price: 25000,
        stock: 200,
        category: categories[2]._id,
        image: 'https://via.placeholder.com/300x400?text=Doraemon',
        description:
          'Truyện tranh nổi tiếng về chú mèo máy và những bảo bối thần kỳ.',
      },
      {
        title: 'Dế Mèn Phiêu Lưu Ký',
        author: 'Tô Hoài',
        price: 49000,
        stock: 130,
        category: categories[2]._id,
        image: 'https://via.placeholder.com/300x400?text=De+Men',
        description:
          'Tác phẩm văn học thiếu nhi kinh điển của Việt Nam.',
      },
      {
        title: 'Totto-Chan - Cô Bé Bên Cửa Sổ',
        author: 'Tetsuko Kuroyanagi',
        price: 79000,
        stock: 95,
        category: categories[2]._id,
        image: 'https://via.placeholder.com/300x400?text=Totto+Chan',
        description:
          'Hồi ký tuổi thơ đầy cảm xúc về một cô bé đặc biệt.',
      },
    ]);

    console.log(`   ✓ Created ${books.length} books:`);
    books.forEach((book, index) => {
      console.log(`     ${index + 1}. ${book.title} - ${book.price.toLocaleString('vi-VN')}đ (Stock: ${book.stock})`);
    });
    console.log('');

    // ==================== SUMMARY ====================
    console.log('📊 Seeding Summary:');
    console.log('   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`   👥 Users:      ${await User.countDocuments()}`);
    console.log(`   📚 Categories: ${await Category.countDocuments()}`);
    console.log(`   📖 Books:      ${await Book.countDocuments()}`);
    console.log('   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');

    // ==================== LOGIN INFO ====================
    console.log('🔐 Login Credentials:');
    console.log('   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('   👨‍💼 Admin:');
    console.log('      Email:    admin@gmail.com');
    console.log('      Password: 123456');
    console.log('');
    console.log('   👤 User:');
    console.log('      Email:    user@gmail.com');
    console.log('      Password: 123456');
    console.log('   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');

    console.log('✅ Seeding completed successfully!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error.message);
    process.exit(1);
  }
};

// Run seeder
const runSeeder = async () => {
  await connectDB();
  await seedData();
};

runSeeder();

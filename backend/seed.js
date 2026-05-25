const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedUsers = [
  {
    userId: 'admin01',
    password: 'admin123',
    role: 'Admin',
    name: 'Akash Admin',
    email: 'admin@mploychek.com',
    department: 'Management',
  },
  {
    userId: 'user01',
    password: 'user123',
    role: 'General User',
    name: 'Ravi Kumar',
    email: 'ravi@mploychek.com',
    department: 'Engineering',
  },
  {
    userId: 'user02',
    password: 'user123',
    role: 'General User',
    name: 'Priya Sharma',
    email: 'priya@mploychek.com',
    department: 'HR',
  },
  {
    userId: 'user03',
    password: 'user123',
    role: 'General User',
    name: 'Karan Mehta',
    email: 'karan@mploychek.com',
    department: 'Finance',
  },
  {
    userId: 'user04',
    password: 'user123',
    role: 'General User',
    name: 'Sneha Nair',
    email: 'sneha@mploychek.com',
    department: 'Engineering',
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing users
    await User.deleteMany({});
    console.log('🗑️  Cleared existing users');

    // Save one by one so pre('save') bcrypt hook runs
    for (const userData of seedUsers) {
      const user = new User(userData);
      await user.save();
    }

    console.log('✅ Dummy users inserted successfully!');
    console.log('\n🔐 Login Credentials:');
    console.log('Admin  → userId: admin01 | password: admin123');
    console.log('User   → userId: user01  | password: user123');

    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Seed Error:', err);
    process.exit(1);
  }
};

seedDB();
/**
 * seed.js — Run this once to create an Admin account
 * Usage: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User     = require('./models/User');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/eventdb');
  console.log('Connected to MongoDB...');

  // Remove existing admin
  await User.deleteOne({ email: 'admin@eventapp.com' });

  const admin = await User.create({
    name:     'Admin User',
    email:    'admin@eventapp.com',
    password: 'admin123',      // auto-hashed by pre-save hook
    role:     'admin'
  });

  console.log('✅  Admin created:');
  console.log('    Email   :', admin.email);
  console.log('    Password: admin123');
  console.log('    Role    :', admin.role);

  mongoose.disconnect();
}

seed().catch(err => { console.error(err); process.exit(1); });

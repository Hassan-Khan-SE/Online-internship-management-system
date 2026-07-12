// Run with: node seed/seedCategories.js
require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('../models/Category');

const categories = [
  'Software Development',
  'Digital Marketing',
  'Graphic Design',
  'Data Science',
  'Finance',
  'Content Writing',
  'Human Resources',
  'Business Development',
  'Customer Support',
  'UI/UX Design',
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB, seeding categories...');

  for (const name of categories) {
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-');
    await Category.findOneAndUpdate(
      { slug },
      { name, slug, isActive: true },
      { upsert: true, new: true }
    );
    console.log(`  Seeded: ${name}`);
  }

  console.log('Done seeding categories.');
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error('Seeding failed:', err.message);
  process.exit(1);
});

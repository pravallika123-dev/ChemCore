const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Material = require('./models/Material');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing
    await User.deleteMany({});
    await Material.deleteMany({});

    // Create Admin User
    const admin = new User({
      name: 'Admin User',
      email: 'admin@chemcore.com',
      password: 'password123',
      role: 'admin'
    });
    await admin.save();
    console.log('Admin user created (admin@chemcore.com / password123)');

    // Create Materials
    const materials = [
      { materialName: 'Ethylene Glycol', quantity: 150, unit: 'L', supplier: 'Industrial Chem', stockLevel: 'Normal' },
      { materialName: 'Sulfuric Acid', quantity: 20, unit: 'L', supplier: 'Linde', stockLevel: 'Low' },
      { materialName: 'Caustic Soda', quantity: 500, unit: 'kg', supplier: 'BaseCorp', stockLevel: 'Normal' },
      { materialName: 'Benzene Pure', quantity: 5, unit: 'L', supplier: 'Sigma', stockLevel: 'Critical' },
    ];
    await Material.insertMany(materials);
    console.log('Sample materials seeded');

    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedData();

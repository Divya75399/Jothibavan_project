const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');
const Admin = require('./models/Admin');
const Dish = require('./models/Dish');
const Settings = require('./models/Settings');

// Load environment variables from parent directory
require("dotenv").config({ path: path.resolve(__dirname, '../.env') });

const seedDatabase = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional - comment out in production)
    console.log('🗑️  Clearing existing data...');
    await Admin.deleteMany({});
    await Dish.deleteMany({});
    await Settings.deleteMany({});

    // Create admin user
    console.log('👤 Creating admin user...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const admin = await Admin.create({
      name: 'Admin User',
      email: 'admin@jothibavan.com',
      password: hashedPassword,
      role: 'super_admin',
      isActive: true
    });

    console.log('✅ Admin created:', admin.email);

    // Create sample dishes
    console.log('🍽️  Creating sample dishes...');
    const dishes = [
      {
        name: 'Masala Dosa',
        description: 'Crispy rice crepe filled with spiced potato filling, served with sambhar and chutneys',
        category: 'Main Course',
        price: 80,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Masala+Dosa',
        tags: ['vegetarian', 'south-indian', 'breakfast'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Idli Sambhar',
        description: 'Steamed rice cakes served with flavorful lentil soup and coconut chutney',
        category: 'Main Course',
        price: 50,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Idli+Sambhar',
        tags: ['vegetarian', 'south-indian', 'healthy', 'breakfast'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Paneer Butter Masala',
        description: 'Cottage cheese cubes cooked in rich tomato and butter gravy',
        category: 'Main Course',
        price: 180,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Paneer+Butter+Masala',
        tags: ['vegetarian', 'north-indian', 'curry'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Chicken Biryani',
        description: 'Aromatic basmati rice cooked with tender chicken pieces and traditional spices',
        category: 'Main Course',
        price: 220,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Chicken+Biryani',
        tags: ['non-vegetarian', 'rice', 'biryani'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Vada',
        description: 'Crispy lentil fritters served with chutneys',
        category: 'Appetizer',
        price: 40,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Vada',
        tags: ['vegetarian', 'south-indian', 'fried'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Filter Coffee',
        description: 'Traditional South Indian filter coffee made with fresh milk and coffee decoction',
        category: 'Beverage',
        price: 30,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Filter+Coffee',
        tags: ['beverage', 'coffee', 'hot'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Gulab Jamun',
        description: 'Soft milk-solid balls soaked in rose-flavored sugar syrup',
        category: 'Dessert',
        price: 60,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Gulab+Jamun',
        tags: ['vegetarian', 'sweet', 'dessert'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Pongal',
        description: 'Comfort rice and lentil dish tempered with black pepper and ghee',
        category: 'Main Course',
        price: 70,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Pongal',
        tags: ['vegetarian', 'south-indian', 'comfort-food'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Curd Rice',
        description: 'Cooling rice mixed with fresh yogurt and tempered with mustard seeds',
        category: 'Main Course',
        price: 60,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Curd+Rice',
        tags: ['vegetarian', 'south-indian', 'cooling'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Samosa',
        description: 'Crispy pastry filled with spiced potato and peas',
        category: 'Snack',
        price: 35,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Samosa',
        tags: ['vegetarian', 'snack', 'fried'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'JB Meals',
        description: 'Signature combo meal featuring a selection of our most popular vegetarian dishes',
        category: 'Special',
        price: 150,
        rating: 4.5,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=JB+Meals',
        tags: ['special', 'combo', 'vegetarian'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Mushroom Biryani',
        description: 'Fragrant basmati rice cooked with fresh mushrooms, aromatic spices, and herbs',
        category: 'Main Course',
        price: 180,
        rating: 4.3,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Mushroom+Biryani',
        tags: ['vegetarian', 'rice', 'biryani', 'mushroom'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Paneer Fried Rice',
        description: 'Fluffy fried rice cooked with cottage cheese cubes and colorful vegetables',
        category: 'Main Course',
        price: 140,
        rating: 4.2,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Paneer+Fried+Rice',
        tags: ['vegetarian', 'rice', 'paneer', 'fried-rice'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Mushroom Fried Rice',
        description: 'Delicious fried rice loaded with tender mushroom pieces and aromatic spices',
        category: 'Main Course',
        price: 130,
        rating: 4.1,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Mushroom+Fried+Rice',
        tags: ['vegetarian', 'rice', 'mushroom', 'fried-rice'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Gobi 65',
        description: 'Crispy breaded cauliflower florets deep fried with a blend of exotic spices',
        category: 'Appetizer',
        price: 120,
        rating: 4.4,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Gobi+65',
        tags: ['vegetarian', 'appetizer', 'fried', 'spicy'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Gobi Manchurian',
        description: 'Crispy cauliflower in a tangy and spicy Indo-Chinese gravy with soy and garlic notes',
        category: 'Main Course',
        price: 140,
        rating: 4.3,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Gobi+Manchurian',
        tags: ['vegetarian', 'indo-chinese', 'cauliflower', 'gravy'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Paneer Pepper Fry',
        description: 'Succulent paneer cubes tossed with aromatic green and black pepper and onions',
        category: 'Main Course',
        price: 160,
        rating: 4.2,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Paneer+Pepper+Fry',
        tags: ['vegetarian', 'paneer', 'peppered', 'dry-fry'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Paneer Manchurian',
        description: 'Paneer fritters immersed in a glossy, umami-rich Manchurian gravy',
        category: 'Main Course',
        price: 160,
        rating: 4.3,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Paneer+Manchurian',
        tags: ['vegetarian', 'paneer', 'indo-chinese', 'gravy'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Mushroom 65',
        description: 'Tender mushroom pieces coated and fried with a blend of aromatic spices, crispy and flavorful',
        category: 'Appetizer',
        price: 110,
        rating: 4.1,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Mushroom+65',
        tags: ['vegetarian', 'appetizer', 'fried', 'mushroom'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Chilli Paneer',
        description: 'Fried paneer cubes tossed with fresh green chilies, onions, and a tangy soy-based sauce',
        category: 'Main Course',
        price: 150,
        rating: 4.2,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Chilli+Paneer',
        tags: ['vegetarian', 'paneer', 'spicy', 'chilli'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Mushroom Noodles',
        description: 'Silky noodles tossed with mushrooms, colorful vegetables, and aromatic spices',
        category: 'Main Course',
        price: 120,
        rating: 4.0,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Mushroom+Noodles',
        tags: ['vegetarian', 'noodles', 'mushroom', 'indo-chinese'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      },
      {
        name: 'Chilli Parotta',
        description: 'Flaky layered parotta bread cooked with green chilies, onions, and spices',
        category: 'Main Course',
        price: 90,
        rating: 4.1,
        imageUrl: 'https://via.placeholder.com/300x200/2c3e50/ffffff?text=Chilli+Parotta',
        tags: ['vegetarian', 'bread', 'parotta', 'chilli'],
        createdBy: admin._id,
        isActive: true,
        isAvailable: true
      }
    ];

    const createdDishes = await Dish.insertMany(dishes);
    console.log(`✅ Created ${createdDishes.length} dishes`);

    // Create site settings
    console.log('⚙️  Creating site settings...');
    await Settings.create({
      hotelName: 'Jothi Bavan',
      description: 'Welcome to Jothi Bavan - Where tradition meets taste. Experience authentic South Indian cuisine prepared with love and served with care.',
      tagline: 'Authentic flavors, memorable experiences',
      features: [
        {
          title: 'Fresh Ingredients',
          description: 'We use only the freshest ingredients sourced daily from local markets',
          icon: '🌿'
        },
        {
          title: 'Authentic Recipes',
          description: 'Traditional recipes passed down through generations of expert chefs',
          icon: '👨‍🍳'
        },
        {
          title: 'Hygienic Environment',
          description: 'Clean and sanitized dining areas maintained to the highest standards',
          icon: '✨'
        },
        {
          title: 'Quick Service',
          description: 'Fast and efficient service without compromising on quality',
          icon: '⚡'
        }
      ],
      contactInfo: {
        phone: '+91 1234567890',
        email: 'info@jothibavan.com',
        address: '123 Main Street, Gandhi Nagar',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600001'
      },
      socialMedia: {
        facebook: 'https://facebook.com/jothibavan',
        instagram: 'https://instagram.com/jothibavan',
        twitter: 'https://twitter.com/jothibavan'
      },
      businessHours: {
        monday: { open: '07:00 AM', close: '10:00 PM' },
        tuesday: { open: '07:00 AM', close: '10:00 PM' },
        wednesday: { open: '07:00 AM', close: '10:00 PM' },
        thursday: { open: '07:00 AM', close: '10:00 PM' },
        friday: { open: '07:00 AM', close: '10:00 PM' },
        saturday: { open: '07:00 AM', close: '10:00 PM' },
        sunday: { open: '07:00 AM', close: '10:00 PM' }
      }
    });

    console.log('✅ Site settings created');

    console.log('\n✨ Database seeded successfully!\n');
    console.log('📧 Admin Email: admin@jothibavan.com');
    console.log('🔑 Admin Password: admin123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();

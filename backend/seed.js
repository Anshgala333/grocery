import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';

const products = [
  { name: 'Apple', price: 150, category: 'fruit', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop' },
  { name: 'Banana', price: 40, category: 'fruit', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop' },
  { name: 'Orange', price: 80, category: 'fruit', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=300&h=300&fit=crop' },
  { name: 'Mango', price: 120, category: 'fruit', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&h=300&fit=crop' },
  { name: 'Strawberry', price: 200, category: 'fruit', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=300&fit=crop' },
  { name: 'Grapes', price: 90, category: 'fruit', image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=300&h=300&fit=crop' },
  { name: 'Tomato', price: 30, category: 'vegetable', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop' },
  { name: 'Potato', price: 25, category: 'vegetable', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba5d0?w=300&h=300&fit=crop' },
  { name: 'Onion', price: 35, category: 'vegetable', image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=300&h=300&fit=crop' },
  { name: 'Carrot', price: 45, category: 'vegetable', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=300&fit=crop' },
  { name: 'Spinach', price: 30, category: 'vegetable', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop' },
  { name: 'Broccoli', price: 55, category: 'vegetable', image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300&h=300&fit=crop' }
];

const seedDB = async () => {
  try {
    // Seed admin
    const adminExists = await User.findOne({ email: 'admin@gmail.com' });
    if (!adminExists) {
      const hashed = await bcrypt.hash('admin', 10);
      await User.create({ name: 'Admin', email: 'admin@gmail.com', password: hashed, role: 'admin' });
      console.log('Admin account seeded');
    }

    // Seed products
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(products);
      console.log('Products seeded');
    }
  } catch (err) {
    console.log('Seed error:', err.message);
  }
};

export default seedDB;

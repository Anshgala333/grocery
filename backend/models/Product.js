import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, enum: ['fruit', 'vegetable'], required: true },
  image: { type: String, required: true },
  stock: { type: Number, default: 100 }
});

export default mongoose.model('Product', productSchema);

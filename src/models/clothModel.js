import mongoose, { Schema } from "mongoose";

const clothSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  originalPrice: {
    type: Number,
    required: true,
  },
  discountedPrice: {
    type: Number,
    required: true,
  },
  discountPercentage: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  sizesAvailable: {
    type: [String], // Example: ["S", "M", "L", "XL"]
    required: true,
    validate: {
      validator: (arr) => arr.length > 0,
      message: 'At least one size must be specified.'
    }
  },
  stock: {
    type: Number,
    required: true,
    min: [0, 'Stock cannot be negative']
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  coverImage: {
    type: String,
    required: true // URL of the image
  },
  category: {
    type: String,
    enum: ['male', 'female'],
    required: true
  }
}, { timestamps: true });

const Cloth = mongoose.models.Cloth || mongoose.model('Cloth', clothSchema);
export default Cloth;

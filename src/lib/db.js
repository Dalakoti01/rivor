import mongoose from 'mongoose';

let isConnected = false; // track connection status across hot reloads

export const connectDB = async () => {
  if (isConnected) return;

  try {
    const uri = process.env.MONGO_URI;

    if (!uri) throw new Error('MONGO_URI not found in environment variables.');

    const db = await mongoose.connect(uri);

    isConnected = true;
    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
  }
};

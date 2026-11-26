import mongoose from 'mongoose';

export default async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('Could not connect to MongoDB:', err.message);
    console.error('Is MongoDB running? If you use Atlas, check MONGO_URI and your IP access list.');
    process.exit(1);
  }
}

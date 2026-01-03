import mongoose from 'mongoose';
import { config } from './env';

const connectDB = async () => {
  try {
    await mongoose.connect(`${config.mongoDbUri}`);
        console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ Error in Database connection:', err);
    process.exit(1);
  }
};

export default connectDB;

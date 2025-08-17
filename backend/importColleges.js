import mongoose from 'mongoose';
import dotenv from 'dotenv';
import College from './models/college.js';
import mockColleges from './mockColleges.js';

dotenv.config();

async function importData() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected for seeding.');

    await College.deleteMany({});
    console.log('Existing college data cleared.');

    await College.insertMany(mockColleges);
    console.log('Mock college data inserted!');

    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
    process.exit(0);
  } catch (err) {
    console.error('Error during data import:', err);
    process.exit(1);
  }
}

importData(); 
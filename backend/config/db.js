const mongoose = require('mongoose');

let mongoConnected = false;

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri || uri.includes('<YOUR_')) {
      console.log('MONGODB_URI not configured. Running with in-memory store.');
      return false;
    }
    const conn = await mongoose.connect(uri);
    mongoConnected = true;
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return true;
  } catch (err) {
    console.error(`DB connection error: ${err.message}. Running with in-memory store.`);
    return false;
  }
};

const isMongoConnected = () => mongoConnected;

module.exports = connectDB;
module.exports.isMongoConnected = isMongoConnected;

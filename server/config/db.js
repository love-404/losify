const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lost_and_found';
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('\nCould not connect to MongoDB at:', uri);
    console.error(err.message);
    console.error('Start MongoDB locally, or put a MongoDB Atlas URL in server/.env (MONGO_URI).\n');
    process.exit(1);
  }
};

const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
  
  
  const uri = process.env.MONGO_URI;

    await mongoose.connect(uri).then(() => {
      console.log('Connected to MongoDB');
    }).catch((error) => {
      console.error('Error connecting to MongoDB:', error);
      process.exit(1);
    });
  
};

module.exports = { connectDB };

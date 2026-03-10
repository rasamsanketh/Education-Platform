const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

async function connectDB(uri) {
  try {
    // Try to connect to provided URI first
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected to Atlas');
  } catch (err) {
    // If connection fails, start in-memory MongoDB for development/testing
    console.log('Atlas connection failed, starting in-memory MongoDB...');
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected (In-Memory)');
  }
}

module.exports = connectDB;

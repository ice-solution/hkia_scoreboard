const mongoose = require('mongoose');

let isConnected = false;

async function connectDB() {
  if (isConnected) {
    return;
  }

  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI 未設定，請檢查環境變數。');
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('✅ MongoDB 已連線');
  } catch (error) {
    console.error('❌ MongoDB 連線失敗:', error.message);
    process.exit(1);
  }
}

module.exports = connectDB;


require('dotenv').config();
const mongoose = require('mongoose');

async function wipe() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI not found');
    process.exit(1);
  }
  
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to DB');

  const collections = mongoose.connection.collections;
  for (const key in collections) {
    const collection = collections[key];
    await collection.deleteMany({});
    console.log(`Cleared ${key}`);
  }
  
  console.log('Database wiped successfully');
  process.exit(0);
}

wipe();

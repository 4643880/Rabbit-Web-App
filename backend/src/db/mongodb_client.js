import mongoose from 'mongoose';
import {
  DB_NAME,
  MONGO_DB_CLUSTER,
  MONGO_DB_PASS,
  MONGO_DB_USER
} from '../config/env.js';

async function connectToDB() {
  try {
    const uri = `mongodb+srv://${MONGO_DB_USER}:${MONGO_DB_PASS}@${MONGO_DB_CLUSTER}/${DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`;

    const connectionInstance = await mongoose.connect(uri);
    console.log(
      `\nMongoDB connected || DB Host: ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.error('MongoDB connection error: ', error);
    process.exit(1);
  }
}

export default connectToDB;

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { DB_NAME } from '../constants.js';
import User from '../models/user.models.js';

dotenv.config({ path: './.env' });

async function connectToDB() {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGO_DB_URL}/${DB_NAME}`
    );
    console.log(
      `\nMongoDB connected || DB Host: ${connectionInstance.connection.host}`
    );

    // Testing
    const newUser = new User({
      name: 'Aizaz1dkfdijfie',
      email: 'aizazinoino1@gmail.com'
    });
    await newUser.save();
    process.exit(1);
  } catch (error) {
    console.error('Mongodb connection error: ', error);
    process.exit(1);
  }
}

export default connectToDB;

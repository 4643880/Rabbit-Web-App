import User from '../models/user.model.js';
import Product from '../models/product.model.js';
import { users } from './data/users.js';
import 'colors';
import products from './data/products.js';
import connectToDBWithRetry from '../db/mongodb_client.js';
import Cart from '../models/cart.model.js';

const importData = async () => {
  try {
    // Connect to DB
    await connectToDBWithRetry();

    // Delete Old Data
    await User.deleteMany();
    await Product.deleteMany();
    await Cart.deleteMany();

    // Insert new users
    const createdUsers = await User.insertMany(users);

    // Map admin user to the products
    const adminUser = createdUsers.find(eachUser => eachUser.role === 'admin');
    const sampleProducts = products.map(eachProduct => ({
      ...eachProduct,
      userRef: adminUser._id
    }));

    // Insert Sample Products
    await Product.insertMany(sampleProducts);

    console.log('Data Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectToDBWithRetry();

    await User.deleteMany();
    await Product.deleteMany();

    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

// Need to Run: node seeder.js   OR   node seeder.js -d
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}

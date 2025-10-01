import Product from '../models/product.model.js';

class AdminProductRepository {
  async getAllProducts() {
    return await Product.find({});
  }
}

const adminProductRepository = new AdminProductRepository();
export default adminProductRepository;

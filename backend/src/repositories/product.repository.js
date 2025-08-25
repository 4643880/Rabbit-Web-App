import Product from '../models/product.model.js';

class ProductRepository {
  async createProduct(data) {
    return await Product.create(data);
  }
}

const productRepository = new ProductRepository();
export default productRepository;

import Product from '../models/product.model.js';

class ProductRepository {
  async deleteProduct(getId) {
    return await Product.findByIdAndDelete(getId).select('-__v');
  }

  async createProduct(data) {
    return await Product.create(data);
  }

  async findProductById(getId) {
    return await Product.findById(getId).select('-__v');
  }
}

const productRepository = new ProductRepository();
export default productRepository;

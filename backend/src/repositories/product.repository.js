import Product from '../models/product.model.js';

class ProductRepository {
  async getSimilarProducts(getId, getGender, getCategory) {
    return await Product.find({
      _id: { $ne: getId },
      $and: [{ gender: getGender }, { category: getCategory }]
    }).limit(4);
  }

  async getNewArrivals() {
    return await Product.find().sort({ createdAt: -1 }).limit(8);
  }

  async getBestSeller() {
    return await Product.findOne().sort({ rating: -1 });
  }

  async getFilteredProducts(getQuery, getSort, getLimit) {
    return await Product.find(getQuery).sort(getSort).limit(getLimit);
  }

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

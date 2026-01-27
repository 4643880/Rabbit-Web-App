import StatusCodes from '../constants/status_codes.js';
import adminProductRepository from '../repositories/admin.product.repository.js';
import ApiError from '../utils/api_error_handler.js';

class AdminProductService {
  async getAllProducts() {
    const products = await adminProductRepository.getAllProducts();

    if (!products || products.length === 0) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Products Not Found!');
    }

    return products;
  }

  async deleteProduct(getId) {
    const deletedProduct = await adminProductRepository.deleteProduct(getId);

    if (!deletedProduct) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        `Product with id ${getId} not found`
      );
    }

    return deletedProduct;
  }
  async updateProduct(getId, productData) {
    const fetchedProduct = await adminProductRepository.findProductById(getId);

    if (!fetchedProduct) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        `Product with id ${getId} not found`
      );
    }

    Object.keys(productData).map(eachKey => {
      if (productData[eachKey] !== undefined && productData[eachKey] != null) {
        fetchedProduct[eachKey] = productData[eachKey];
      }
    });

    const updatedProduct = await fetchedProduct.save();

    return updatedProduct;
  }

  async createProduct(userRef, productData) {
    return await adminProductRepository.createProduct({
      ...productData,
      userRef
    });
  }
}

const adminProductService = new AdminProductService();
export default adminProductService;

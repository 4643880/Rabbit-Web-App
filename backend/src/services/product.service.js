import StatusCodes from '../constants/status_codes.js';
import productRepository from '../repositories/product.repository.js';
import ApiError from '../utils/api_error_handler.js';

class ProductService {
  async deleteProduct(getId) {
    const deletedProduct = await productRepository.deleteProduct(getId);

    if (!deletedProduct) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        `Product with id ${getId} not found`
      );
    }

    return deletedProduct;
  }
  async updateProduct(getId, productData) {
    const fetchedProduct = await productRepository.findProductById(getId);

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
    return await productRepository.createProduct({ ...productData, userRef });
  }
}

const productService = new ProductService();
export default productService;

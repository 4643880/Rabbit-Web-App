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
}

const adminProductService = new AdminProductService();
export default adminProductService;

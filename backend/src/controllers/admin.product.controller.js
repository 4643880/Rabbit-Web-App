import StatusCodes from '../constants/status_codes.js';
import adminProductService from '../services/admin.product.service.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class AdminProductController {
  getAllProducts = asyncHandler(async (req, res, _next) => {
    const products = await adminProductService.getAllProducts();

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          products,
          'success',
          'Products Fetched Successfully!'
        )
      );
  });
}

const adminProductController = new AdminProductController();
export default adminProductController;

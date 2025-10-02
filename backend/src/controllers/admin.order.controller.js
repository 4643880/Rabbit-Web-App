import StatusCodes from '../constants/status_codes.js';
import adminOrderService from '../services/admin.order.service.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class AdminOrderController {
  getAlLOrders = asyncHandler(async (req, res, _next) => {
    const allOrders = await adminOrderService.getAlLOrders();

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          allOrders,
          'success',
          'Orders Fetched Successfully!'
        )
      );
  });
}

const adminOrderController = new AdminOrderController();
export default adminOrderController;

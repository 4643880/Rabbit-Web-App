import StatusCodes from '../constants/status_codes.js';
import orderService from '../services/order.service.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class OrderController {
  myOrders = asyncHandler(async (req, res, _next) => {
    const userId = req.newVerifiedUser._id;

    const myOrders = await orderService.myOrders(userId);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          myOrders,
          'success',
          'All Orders Fetched Successfully...'
        )
      );
  });

  findOrderById = asyncHandler(async (req, res, _next) => {
    const orderId = req.params.id;

    const order = await orderService.findOrderById(orderId);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          order,
          'success',
          'Order Fetched Successfully...'
        )
      );
  });
}

const orderController = new OrderController();
export default orderController;

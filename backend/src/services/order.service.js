import StatusCodes from '../constants/status_codes.js';
import orderRepository from '../repositories/order.repository.js';
import ApiError from '../utils/api_error_handler.js';

class OrderService {
  async myOrders(userId) {
    const myOrders = await orderRepository.findAllMyOrders(userId);

    if (!myOrders || myOrders.length === 0) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'No orders found for this user!'
      );
    }

    return myOrders;
  }
  async findOrderById(orderId) {
    const order = await orderRepository.findOrderById(orderId);

    if (!order) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'No orders found with given ID!'
      );
    }

    return order;
  }
}

const orderService = new OrderService();
export default orderService;

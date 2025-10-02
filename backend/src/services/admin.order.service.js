import StatusCodes from '../constants/status_codes.js';
import adminOrderRepository from '../repositories/admin.order.repository.js';
import orderRepository from '../repositories/order.repository.js';
import ApiError from '../utils/api_error_handler.js';

class AdminOrderService {
  async getAlLOrders() {
    const allOrders = await adminOrderRepository.getAlLOrders();

    if (!allOrders || allOrders.length === 0) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Orders Not Found!');
    }

    return allOrders;
  }

  async updateOrderStatus(orderId, getData) {
    const fetchedOrder = await orderRepository.findOrderById(orderId);
    const { orderStatus } = getData;

    if (!fetchedOrder) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'Orders Not Found with given ID!'
      );
    }

    const updatedOrder = await adminOrderRepository.updateOrderStatus(
      orderId,
      orderStatus
    );

    return updatedOrder;
  }

  async deleteOrder(orderId) {
    const fetchedOrder = await orderRepository.findOrderById(orderId);

    if (!fetchedOrder) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'Orders Not Found with given ID!'
      );
    }

    const result = await adminOrderRepository.deleteOrder(orderId);

    return result;
  }
}

const adminOrderService = new AdminOrderService();
export default adminOrderService;

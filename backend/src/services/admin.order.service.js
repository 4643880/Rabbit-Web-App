import StatusCodes from '../constants/status_codes.js';
import adminOrderRepository from '../repositories/admin.order.repository.js';
import ApiError from '../utils/api_error_handler.js';

class AdminOrderService {
  async getAlLOrders() {
    const allOrders = await adminOrderRepository.getAlLOrders();

    if (!allOrders || allOrders.length === 0) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Orders Not Found!');
    }

    return allOrders;
  }
}

const adminOrderService = new AdminOrderService();
export default adminOrderService;

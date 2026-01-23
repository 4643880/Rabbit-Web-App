import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class OrderService {
  fetchOrders = async () => {
    const response = await api.get(`${API_ENDPOINTS.ORDER.LIST}`);

    return response;
  };

  findOrderById = async orderId => {
    const response = await api.get(`${API_ENDPOINTS.ORDER.DETAILS(orderId)}`);
    return response;
  };
}

const orderService = new OrderService();
export default orderService;

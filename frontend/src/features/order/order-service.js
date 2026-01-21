import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class OrderService {
  fetchOrders = async () => {
    const response = await api.get(`${API_ENDPOINTS.ORDER.LIST}`);

    return response;
  };
}

const orderService = new OrderService();
export default orderService;

import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class AdminOrderService {
  fetchAllOrders = async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.ORDER.LIST);
    return response;
  };
}

const adminOrderService = new AdminOrderService();
export default adminOrderService;

import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class AdminOrderService {
  fetchAllOrders = async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.ORDER.LIST);
    return response;
  };

  updateOrderDeliveryStatus = async ({ id, orderStatus }) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.ORDER.STATUS(id), {
      orderStatus
    });
    return response;
  };

  deleteOrder = async id => {
    const response = await api.delete(API_ENDPOINTS.ADMIN.ORDER.DELETE(id));
    return response;
  };
}

const adminOrderService = new AdminOrderService();
export default adminOrderService;

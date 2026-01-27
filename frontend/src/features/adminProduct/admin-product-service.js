import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class AdminProductService {
  getAllProducts = async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.PRODUCT.LIST);
    return response;
  };
}

const adminProductService = new AdminProductService();
export default adminProductService;

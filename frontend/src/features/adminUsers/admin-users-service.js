import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class AdminService {
  fetchUsers = async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.USERS.ALLUSERS);
    return response;
  };
}

const adminService = new AdminService();
export default adminService;
